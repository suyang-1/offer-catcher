// 匹配算法核心实现

interface SkillsMap {
  [key: string]: number;
}

interface PersonalityMap {
  [key: string]: number;
}

interface PreferenceData {
  city?: string;
  workStyle?: string;
  salary_range?: string;
  salaryMin?: number;
  industry?: string;
}

/**
 * 向量点积：只计算两个向量共有维度的点积
 * 归一化到 [0, 1]
 */
function dotProduct(a: SkillsMap | PersonalityMap, b: SkillsMap | PersonalityMap): number {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  const commonKeys = keysA.filter((k) => k in b);

  if (commonKeys.length === 0) return 0;

  let dotSum = 0;
  let normA = 0;
  let normB = 0;

  // 计算共有维度的点积
  for (const k of commonKeys) {
    dotSum += a[k] * b[k];
  }

  // 计算所有维度的模
  for (const k of keysA) {
    normA += a[k] * a[k];
  }
  for (const k of keysB) {
    normB += b[k] * b[k];
  }

  normA = Math.sqrt(normA);
  normB = Math.sqrt(normB);

  if (normA === 0 || normB === 0) return 0;

  // 余弦相似度
  return dotSum / (normA * normB);
}

/**
 * 技能匹配得分
 * 综合考虑：共有技能的匹配度 + 技能覆盖率
 */
export function calculateSkillScore(
  userSkills: SkillsMap,
  jobSkills: SkillsMap
): number {
  if (Object.keys(jobSkills).length === 0) return 100;

  const jobSkillNames = Object.keys(jobSkills);
  let matchSum = 0;
  let coveredCount = 0;

  for (const skill of jobSkillNames) {
    if (skill in userSkills) {
      // 用户有该技能，计算匹配程度
      const userLevel = userSkills[skill];
      const jobLevel = jobSkills[skill];
      if (userLevel >= jobLevel) {
        matchSum += 1; // 完全满足
      } else {
        matchSum += userLevel / jobLevel; // 部分满足
      }
      coveredCount++;
    }
    // 没有的技能得0分
  }

  // 覆盖率权重 40%，匹配度权重 60%
  const coverageRate = coveredCount / jobSkillNames.length;
  const matchRate = coveredCount > 0 ? matchSum / coveredCount : 0;

  return Math.round((coverageRate * 0.4 + matchRate * 0.6) * 100);
}

/**
 * 性格匹配得分
 */
export function calculatePersonalityScore(
  userPersonality: PersonalityMap,
  jobPersonality: PersonalityMap
): number {
  if (Object.keys(jobPersonality).length === 0) return 100;

  return Math.round(dotProduct(userPersonality, jobPersonality) * 100);
}

/**
 * 偏好匹配得分
 */
export function calculatePreferenceScore(
  userPref: PreferenceData,
  jobPref: PreferenceData
): number {
  let score = 100;
  let factors = 0;

  // 城市匹配
  if (userPref.city && jobPref.city) {
    factors++;
    if (userPref.city !== jobPref.city) {
      score -= 30;
    }
  }

  // 工作风格匹配
  if (userPref.workStyle && jobPref.workStyle) {
    factors++;
    if (userPref.workStyle !== jobPref.workStyle) {
      const styleDiff = getWorkStyleDiff(userPref.workStyle, jobPref.workStyle);
      score -= styleDiff;
    }
  }

  if (factors === 0) return 100;

  return Math.max(0, Math.round((score / 100) * 100));
}

function getWorkStyleDiff(userStyle: string, jobStyle: string): number {
  const styles = ['远程', '混合', '适中', '坐班'];
  const uIdx = styles.indexOf(userStyle);
  const jIdx = styles.indexOf(jobStyle);
  if (uIdx === -1 || jIdx === -1) return 15;
  const diff = Math.abs(uIdx - jIdx);
  return diff * 15; // 相差越大扣分越多
}

/**
 * 综合匹配得分
 * 技能 50% + 性格 30% + 偏好 20%
 */
export function calculateMatch(
  userSkills: SkillsMap,
  userPersonality: PersonalityMap,
  userPreference: PreferenceData,
  jobSkills: SkillsMap,
  jobPersonality: PersonalityMap,
  jobPreference: PreferenceData
): {
  score: number;
  skillScore: number;
  personalityScore: number;
  preferenceScore: number;
} {
  const skillScore = calculateSkillScore(userSkills, jobSkills);
  const personalityScore = calculatePersonalityScore(userPersonality, jobPersonality);
  const preferenceScore = calculatePreferenceScore(userPreference, jobPreference);

  const score = Math.round(
    0.5 * skillScore + 0.3 * personalityScore + 0.2 * preferenceScore
  );

  return { score, skillScore, personalityScore, preferenceScore };
}

/**
 * 差距分析
 */
export function analyzeGaps(
  userSkills: SkillsMap,
  jobSkills: SkillsMap
): string[] {
  const gaps: string[] = [];

  for (const [skill, requiredLevel] of Object.entries(jobSkills)) {
    if (!(skill in userSkills)) {
      gaps.push(`缺少${skill}技能`);
    } else if (userSkills[skill] < requiredLevel) {
      const currentPct = Math.round(userSkills[skill] * 100);
      const requiredPct = Math.round(requiredLevel * 100);
      gaps.push(`${skill}熟练度不足（当前${currentPct}%，需要${requiredPct}%）`);
    }
  }

  return gaps;
}

/**
 * 优化建议
 */
export function generateSuggestions(
  userSkills: SkillsMap,
  jobSkills: SkillsMap,
  userPersonality: PersonalityMap,
  jobPersonality: PersonalityMap
): { text: string; impact: number }[] {
  const suggestions: { text: string; impact: number }[] = [];

  for (const [skill, requiredLevel] of Object.entries(jobSkills)) {
    if (!(skill in userSkills)) {
      const impact = Math.round(requiredLevel * 0.5 * 50 * 0.01 * 100) / 100;
      suggestions.push({
        text: `学习${skill}技能可提升约${Math.round(impact * 10)}%匹配度`,
        impact: impact,
      });
    } else if (userSkills[skill] < requiredLevel) {
      const diff = requiredLevel - userSkills[skill];
      const impact = Math.round(diff * 0.3 * 50 * 0.01 * 100) / 100;
      suggestions.push({
        text: `提升${skill}熟练度可提升约${Math.round(impact * 10)}%匹配度`,
        impact: impact,
      });
    }
  }

  for (const [dim, requiredLevel] of Object.entries(jobPersonality)) {
    if (!(dim in userPersonality)) {
      suggestions.push({
        text: `培养${dim}特质有助于提升性格匹配`,
        impact: 0.05,
      });
    } else if (userPersonality[dim] < requiredLevel * 0.8) {
      suggestions.push({
        text: `增强${dim}特质可提升性格匹配度`,
        impact: 0.03,
      });
    }
  }

  // 按影响力排序
  return suggestions.sort((a, b) => b.impact - a.impact).slice(0, 5);
}

/**
 * 生成成长路径
 */
export function generatePath(
  userSkills: SkillsMap,
  jobSkills: SkillsMap,
  jobTitle: string
): { id: string; title: string; description: string; type: 'skill' | 'project' | 'internship' | 'certification'; impact: number }[] {
  const path: { id: string; title: string; description: string; type: 'skill' | 'project' | 'internship' | 'certification'; impact: number }[] = [];

  // 缺失的技能 → 学习步骤
  for (const [skill, level] of Object.entries(jobSkills)) {
    if (!(skill in userSkills)) {
      path.push({
        id: `learn-${skill}`,
        title: `学习${skill}`,
        description: `系统学习${skill}，达到${Math.round(level * 100)}%熟练度`,
        type: 'skill',
        impact: Math.round(level * 50 * 0.5),
      });
    } else if (userSkills[skill] < level) {
      path.push({
        id: `improve-${skill}`,
        title: `提升${skill}`,
        description: `将${skill}熟练度从${Math.round(userSkills[skill] * 100)}%提升至${Math.round(level * 100)}%`,
        type: 'skill',
        impact: Math.round((level - userSkills[skill]) * 50 * 0.3),
      });
    }
  }

  // 添加项目实践步骤
  if (path.filter((p) => p.type === 'skill').length > 0) {
    path.push({
      id: 'project-practice',
      title: '完成实战项目',
      description: `通过实际项目巩固所学技能，积累${jobTitle}相关经验`,
      type: 'project',
      impact: 10,
    });
  }

  // 添加实习建议
  path.push({
    id: 'internship',
    title: '获取实习经验',
    description: `争取${jobTitle}方向的实习机会，深入了解岗位需求`,
    type: 'internship',
    impact: 15,
  });

  // 按影响力排序
  return path.sort((a, b) => b.impact - a.impact);
}
