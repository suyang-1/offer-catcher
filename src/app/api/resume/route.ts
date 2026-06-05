import { NextRequest, NextResponse } from "next/server";
import { LLMClient, Config, HeaderUtils } from "coze-coding-dev-sdk";
import { FetchClient } from "coze-coding-dev-sdk";
import { S3Storage } from "coze-coding-dev-sdk";

const SYSTEM_PROMPT = `你是一位专业的简历分析师和职业顾问。你的任务是从用户提供的简历内容中提取结构化信息，并生成简历优化建议。

请严格按照以下JSON格式输出分析结果（不要输出任何其他文字，只输出JSON）：

{
  "name": "从简历中提取的姓名，如果找不到则为空字符串",
  "skills": {
    "技能名称": 熟练度(0-1之间的小数，根据简历中该技能的出现频率、深度和广度判断)
  },
  "personality": {
    "执行": 分数(0-1),
    "探索": 分数(0-1),
    "协作": 分数(0-1),
    "细致": 分数(0-1),
    "领导": 分数(0-1)
  },
  "preference": {
    "city": "从简历推断的意向城市，无法推断则为空字符串",
    "workStyle": "从简历推断的工作风格偏好(坐班/混合/远程)，无法推断则为空字符串",
    "salaryRange": "从简历推断的期望薪资范围，无法推断则为空字符串"
  },
  "suggestions": [
    {
      "category": "内容优化" | "技能补充" | "格式改进" | "经历优化",
      "title": "建议标题",
      "description": "具体建议内容",
      "priority": "high" | "medium" | "low"
    }
  ],
  "summary": "一段简短的简历综合评价(50-100字)"
}

分析规则：
1. 技能提取：从工作经历、项目经历、教育经历、技能清单中提取所有技术技能和软技能，熟练度基于：明确列出且多次使用=0.8-1.0，有项目经验=0.6-0.8，仅提及=0.4-0.6，课程学习=0.3-0.5
2. 性格推断：基于简历中描述的工作方式、团队协作、项目类型等推断性格特征
3. 偏好推断：基于简历中的地域信息、公司类型等推断求职偏好
4. 优化建议：至少给出5条建议，覆盖内容、技能、格式、经历四个维度
5. 重点关注：简历中的亮点和不足，技能与市场需求的匹配度`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, fileUrl } = body as { text?: string; fileUrl?: string };

    let resumeContent = "";

    // If fileUrl is provided, fetch and parse the document
    if (fileUrl) {
      try {
        const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
        const config = new Config();
        const fetchClient = new FetchClient(config, customHeaders);
        const fetchResponse = await fetchClient.fetch(fileUrl);

        if (fetchResponse.status_code !== 0) {
          return NextResponse.json(
            { success: false, error: "文件解析失败，请检查文件链接是否有效" },
            { status: 400 }
          );
        }

        // Extract text content from the parsed document
        const textParts: string[] = [];
        for (const item of fetchResponse.content) {
          if (item.type === "text" && item.text) {
            textParts.push(item.text);
          }
        }
        resumeContent = textParts.join("\n");
      } catch (fetchError) {
        console.error("File fetch error:", fetchError);
        return NextResponse.json(
          { success: false, error: "文件解析失败，请重试" },
          { status: 500 }
        );
      }
    } else if (text) {
      resumeContent = text;
    } else {
      return NextResponse.json(
        { success: false, error: "请提供简历文本或上传简历文件" },
        { status: 400 }
      );
    }

    if (resumeContent.trim().length < 20) {
      return NextResponse.json(
        { success: false, error: "简历内容过短，请提供更完整的简历信息" },
        { status: 400 }
      );
    }

    // Use LLM to analyze the resume
    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    const config = new Config();
    const client = new LLMClient(config, customHeaders);

    const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `请分析以下简历内容，提取结构化信息并给出优化建议：\n\n${resumeContent}`,
      },
    ];

    const response = await client.invoke(messages, {
      model: "doubao-seed-2-0-lite-260215",
      temperature: 0.3,
    });

    // Parse the LLM response
    let analysisResult;
    try {
      // Try to extract JSON from the response (LLM might wrap it in markdown code blocks)
      let jsonStr = response.content.trim();
      const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (jsonMatch) {
        jsonStr = jsonMatch[1].trim();
      }
      analysisResult = JSON.parse(jsonStr);
    } catch {
      console.error("Failed to parse LLM response as JSON:", response.content);
      return NextResponse.json(
        { success: false, error: "AI分析结果解析失败，请重试" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: analysisResult,
    });
  } catch (error) {
    console.error("Resume analysis error:", error);
    return NextResponse.json(
      { success: false, error: "简历分析失败，请重试" },
      { status: 500 }
    );
  }
}

// Handle file upload
export async function PUT(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "请选择文件" },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];
    const allowedExtensions = [".pdf", ".doc", ".docx", ".txt"];
    const fileExt = file.name.toLowerCase().slice(file.name.lastIndexOf("."));

    if (
      !allowedTypes.includes(file.type) &&
      !allowedExtensions.includes(fileExt)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "不支持的文件格式，请上传 PDF、DOC、DOCX 或 TXT 文件",
        },
        { status: 400 }
      );
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, error: "文件大小不能超过10MB" },
        { status: 400 }
      );
    }

    // Upload to S3 storage
    const storage = new S3Storage({
      endpointUrl: process.env.COZE_BUCKET_ENDPOINT_URL,
      accessKey: "",
      secretKey: "",
      bucketName: process.env.COZE_BUCKET_NAME,
      region: "cn-beijing",
    });

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const safeName = `resumes/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

    const fileKey = await storage.uploadFile({
      fileContent: fileBuffer,
      fileName: safeName,
      contentType: file.type || "application/octet-stream",
    });

    // Generate presigned URL for FetchClient to parse
    const presignedUrl = await storage.generatePresignedUrl({
      key: fileKey,
      expireTime: 3600, // 1 hour
    });

    return NextResponse.json({
      success: true,
      data: {
        fileKey,
        fileUrl: presignedUrl,
        fileName: file.name,
      },
    });
  } catch (error) {
    console.error("File upload error:", error);
    return NextResponse.json(
      { success: false, error: "文件上传失败，请重试" },
      { status: 500 }
    );
  }
}
