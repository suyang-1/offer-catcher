"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  FileText,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Loader2,
  X,
  User,
  Briefcase,
  MapPin,
  PenLine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/header";
import { useAppStore } from "@/lib/store";

interface ResumeSkill {
  [key: string]: number;
}

interface ResumePersonality {
  执行?: number;
  探索?: number;
  协作?: number;
  细致?: number;
  领导?: number;
}

interface ResumePreference {
  city?: string;
  workStyle?: string;
  salaryRange?: string;
}

interface Suggestion {
  category: "内容优化" | "技能补充" | "格式改进" | "经历优化";
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

interface AnalysisResult {
  name: string;
  skills: ResumeSkill;
  personality: ResumePersonality;
  preference: ResumePreference;
  suggestions: Suggestion[];
  summary: string;
}

const categoryIcons: Record<string, typeof Lightbulb> = {
  内容优化: PenLine,
  技能补充: Sparkles,
  格式改进: FileText,
  经历优化: Briefcase,
};

const priorityColors: Record<string, string> = {
  high: "text-destructive",
  medium: "text-chart-4",
  low: "text-muted-foreground",
};

const priorityLabels: Record<string, string> = {
  high: "高优先",
  medium: "中优先",
  low: "低优先",
};

export default function ResumePage() {
  const router = useRouter();
  const {
    setSkills,
    setPersonality,
    setPreference,
    setUserName,
    skills,
    personality,
    preference,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<string>("text");
  const [resumeText, setResumeText] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(
    null
  );
  const [error, setError] = useState<string>("");

  const handleFileUpload = useCallback(
    async (file: File) => {
      setIsUploading(true);
      setError("");
      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/resume", {
          method: "PUT",
          body: formData,
        });

        const data = await response.json();
        if (data.success) {
          setUploadedFile(file);
          setFileUrl(data.data.fileUrl);
        } else {
          setError(data.error || "文件上传失败");
        }
      } catch {
        setError("文件上传失败，请重试");
      } finally {
        setIsUploading(false);
      }
    },
    []
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) {
        handleFileUpload(file);
      }
    },
    [handleFileUpload]
  );

  const handleAnalyze = useCallback(async () => {
    if (!resumeText.trim() && !fileUrl) {
      setError("请输入简历文本或上传简历文件");
      return;
    }

    setIsAnalyzing(true);
    setError("");
    setAnalysisResult(null);

    try {
      const response = await fetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: resumeText.trim() || undefined,
          fileUrl: fileUrl || undefined,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setAnalysisResult(data.data);
      } else {
        setError(data.error || "分析失败，请重试");
      }
    } catch {
      setError("网络错误，请重试");
    } finally {
      setIsAnalyzing(false);
    }
  }, [resumeText, fileUrl]);

  const handleApplyProfile = useCallback(() => {
    if (!analysisResult) return;

    // Apply skills
    const newSkills = Object.entries(analysisResult.skills || {}).map(
      ([name, level]) => ({
        name,
        level: Math.round(level * 100),
      })
    );

    // Apply personality
    const newPersonality = Object.entries(
      analysisResult.personality || {}
    ).map(([name, level]) => ({
      name,
      level,
    }));

    // Apply preference
    const newPreference = {
      city: analysisResult.preference?.city || preference.city,
      workStyle:
        analysisResult.preference?.workStyle || preference.workStyle,
      salaryRange:
        analysisResult.preference?.salaryRange || preference.salaryRange,
    };

    // Apply name
    if (analysisResult.name) {
      setUserName(analysisResult.name);
    }

    setSkills(newSkills);
    setPersonality(newPersonality);
    setPreference(newPreference);

    router.push("/profile");
  }, [
    analysisResult,
    setSkills,
    setPersonality,
    setPreference,
    setUserName,
    router,
    preference,
  ]);

  const hasProfile = skills.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Page Title */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                简历分析
              </h1>
              <p className="text-muted-foreground mt-1">
                AI智能解析简历，自动构建用户画像，提供专业优化建议
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!analysisResult ? (
              <motion.div
                key="input"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Input Section */}
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      上传简历
                    </CardTitle>
                    <CardDescription>
                      支持 PDF、DOC、DOCX、TXT 格式，或直接粘贴简历文本
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tabs
                      value={activeTab}
                      onValueChange={setActiveTab}
                    >
                      <TabsList className="mb-4">
                        <TabsTrigger value="text">
                          粘贴文本
                        </TabsTrigger>
                        <TabsTrigger value="file">
                          上传文件
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="text">
                        <Textarea
                          placeholder="请在此粘贴您的简历内容...&#10;&#10;例如：&#10;张三 | 前端开发工程师&#10;联系方式：zhangsan@email.com&#10;&#10;工作经历：&#10;2022.07-至今 腾讯 前端开发工程师&#10;- 负责公司核心产品的前端开发工作&#10;- 使用 React + TypeScript 构建高性能用户界面&#10;..."
                          value={resumeText}
                          onChange={(e) =>
                            setResumeText(e.target.value)
                          }
                          className="min-h-[300px] resize-y"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                          提示：粘贴的简历内容越详细，分析结果越准确
                        </p>
                      </TabsContent>

                      <TabsContent value="file">
                        <div
                          onDrop={handleDrop}
                          onDragOver={(e) => e.preventDefault()}
                          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                            uploadedFile
                              ? "border-primary/50 bg-primary/5"
                              : "border-muted-foreground/25 hover:border-primary/50"
                          }`}
                        >
                          {isUploading ? (
                            <div className="flex flex-col items-center gap-3">
                              <Loader2 className="h-10 w-10 text-primary animate-spin" />
                              <p className="text-sm text-muted-foreground">
                                正在上传文件...
                              </p>
                            </div>
                          ) : uploadedFile ? (
                            <div className="flex flex-col items-center gap-3">
                              <CheckCircle2 className="h-10 w-10 text-primary" />
                              <p className="font-medium text-foreground">
                                {uploadedFile.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                文件已上传，点击下方按钮开始分析
                              </p>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setUploadedFile(null);
                                  setFileUrl("");
                                }}
                              >
                                <X className="h-3 w-3 mr-1" />
                                移除文件
                              </Button>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center gap-3">
                              <Upload className="h-10 w-10 text-muted-foreground" />
                              <p className="font-medium text-foreground">
                                拖拽文件到此处上传
                              </p>
                              <p className="text-xs text-muted-foreground">
                                支持 PDF、DOC、DOCX、TXT，最大 10MB
                              </p>
                              <label>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  asChild
                                >
                                  <span>选择文件</span>
                                </Button>
                                <input
                                  type="file"
                                  className="hidden"
                                  accept=".pdf,.doc,.docx,.txt"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file)
                                      handleFileUpload(file);
                                  }}
                                />
                              </label>
                            </div>
                          )}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>

                {/* Error Display */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6"
                  >
                    <Card className="border-destructive/50 bg-destructive/5">
                      <CardContent className="flex items-center gap-3 pt-6">
                        <AlertTriangle className="h-5 w-5 text-destructive shrink-0" />
                        <p className="text-sm text-destructive">{error}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* Analyze Button */}
                <div className="flex justify-center">
                  <Button
                    size="lg"
                    onClick={handleAnalyze}
                    disabled={
                      isAnalyzing ||
                      (!resumeText.trim() && !fileUrl)
                    }
                    className="px-8"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        AI 正在分析简历...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        开始分析
                      </>
                    )}
                  </Button>
                </div>

                {/* Analyzing Animation */}
                {isAnalyzing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-8 text-center"
                  >
                    <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="flex gap-1">
                        <span
                          className="w-2 h-2 rounded-full bg-primary animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        />
                        <span
                          className="w-2 h-2 rounded-full bg-primary animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        />
                        <span
                          className="w-2 h-2 rounded-full bg-primary animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        />
                      </div>
                      正在提取技能、分析性格、生成优化建议...
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {/* Summary Card */}
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Sparkles className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">
                          简历综合评价
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {analysisResult.summary}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Skills Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <User className="h-5 w-5 text-primary" />
                        提取的技能
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {Object.keys(analysisResult.skills || {}).length > 0 ? (
                        <div className="space-y-3">
                          {Object.entries(analysisResult.skills || {})
                            .sort(([, a], [, b]) => b - a)
                            .map(([name, level]) => (
                              <div key={name}>
                                <div className="flex justify-between mb-1">
                                  <span className="text-sm font-medium">
                                    {name}
                                  </span>
                                  <span className="text-sm text-muted-foreground font-mono">
                                    {Math.round(level * 100)}%
                                  </span>
                                </div>
                                <Progress
                                  value={level * 100}
                                  className="h-2"
                                />
                              </div>
                            ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          未提取到技能信息
                        </p>
                      )}
                    </CardContent>
                  </Card>

                  {/* Personality Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <User className="h-5 w-5 text-primary" />
                        性格特质推断
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {Object.keys(analysisResult.personality || {}).length >
                      0 ? (
                        <div className="space-y-3">
                          {Object.entries(analysisResult.personality || {})
                            .sort(([, a], [, b]) => b - a)
                            .map(([name, score]) => (
                              <div key={name}>
                                <div className="flex justify-between mb-1">
                                  <span className="text-sm font-medium">
                                    {name}
                                  </span>
                                  <span className="text-sm text-muted-foreground font-mono">
                                    {Math.round(score * 100)}%
                                  </span>
                                </div>
                                <Progress
                                  value={score * 100}
                                  className="h-2"
                                />
                              </div>
                            ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          无法推断性格特质
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Preference Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <MapPin className="h-5 w-5 text-primary" />
                      求职偏好推断
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-4">
                      {analysisResult.preference?.city && (
                        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">
                            意向城市：
                            {analysisResult.preference.city}
                          </span>
                        </div>
                      )}
                      {analysisResult.preference?.workStyle && (
                        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50">
                          <Briefcase className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">
                            工作风格：
                            {analysisResult.preference.workStyle}
                          </span>
                        </div>
                      )}
                      {analysisResult.preference?.salaryRange && (
                        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50">
                          <span className="text-sm">
                            期望薪资：
                            {analysisResult.preference.salaryRange}
                          </span>
                        </div>
                      )}
                      {!analysisResult.preference?.city &&
                        !analysisResult.preference?.workStyle &&
                        !analysisResult.preference?.salaryRange && (
                          <p className="text-sm text-muted-foreground">
                            无法从简历中推断求职偏好
                          </p>
                        )}
                    </div>
                  </CardContent>
                </Card>

                {/* Suggestions Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Lightbulb className="h-5 w-5 text-primary" />
                      简历优化建议
                    </CardTitle>
                    <CardDescription>
                      根据简历内容分析，以下建议可帮助提升简历质量
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {(analysisResult.suggestions || []).map(
                        (suggestion, index) => {
                          const Icon =
                            categoryIcons[suggestion.category] ||
                            Lightbulb;
                          return (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex gap-3 p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors"
                            >
                              <div className="p-1.5 rounded-md bg-muted/50 shrink-0 mt-0.5">
                                <Icon className="h-4 w-4 text-muted-foreground" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-medium text-sm">
                                    {suggestion.title}
                                  </span>
                                  <Badge
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {suggestion.category}
                                  </Badge>
                                  <span
                                    className={`text-xs ${priorityColors[suggestion.priority]}`}
                                  >
                                    {priorityLabels[suggestion.priority]}
                                  </span>
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                  {suggestion.description}
                                </p>
                              </div>
                            </motion.div>
                          );
                        }
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button
                    size="lg"
                    onClick={handleApplyProfile}
                    className="px-8"
                  >
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    {hasProfile
                      ? "更新我的画像"
                      : "填充我的画像"}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      setAnalysisResult(null);
                      setResumeText("");
                      setUploadedFile(null);
                      setFileUrl("");
                      setError("");
                    }}
                  >
                    重新分析
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>
    </div>
  );
}
