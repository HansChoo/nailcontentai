import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BlogPostParams, GeneratedBlog, SeoTrend, Platform } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Step 1: Search for the latest Naver SEO trends using Google Search Grounding.
 */
export const fetchLatestSeoTrends = async (oldTrend?: SeoTrend, platform: Platform = 'naver'): Promise<SeoTrend> => {
  try {
    const currentYear = new Date().getFullYear();
    const nextYear = currentYear + 1;
    const model = 'gemini-3.7-flash';
    
    let searchContext = '네이버 블로그 검색 노출 최적화 트렌드 2026';
    if (platform === 'wordpress' || platform === 'tistory' || platform === 'blogspot') {
      searchContext = '구글 SEO 최상위 노출 알고리즘 및 E-E-A-T 트렌드 2026';
    } else if (platform === 'instagram') {
      searchContext = '인스타그램 탐색탭 노출 알고리즘 릴스 카드뉴스 해시태그 트렌드 2026';
    } else if (platform === 'threads') {
      searchContext = '스레드(Threads) 알고리즘 바이럴 소통 트렌드 2026';
    }

    let prompt = `
      Search Google for the latest SEO trends and content best practices regarding "${searchContext}" for ${currentYear}-${nextYear}.
      Find out what type of content structure, keywords, or formats perform best RIGHT NOW for this platform.
      
      Return a brief summary and the changes detected compared to older strategies.
      Format your response EXACTLY like this:
      [SUMMARY]
      <2-3 sentences about the latest trend for this platform>
      ### CHANGES:
      <1-2 sentences about what to avoid or what changed>
    `;

    if (oldTrend) {
       prompt += `\n\nAlso, here is the previous SEO trend summary I have on record: "${oldTrend.summary}". 
       Compare the new information you just found with this previous summary. At the very end of your response, add a section called "### CHANGES:" and briefly list 1-2 bullet points on what has changed or if it remains the same.`;
    }

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const fullText = response.text || "No specific trends found.";
    let summary = fullText;
    let changes = "새로운 정보 업데이트됨";

    if (oldTrend && fullText.includes("### CHANGES:")) {
       const parts = fullText.split("### CHANGES:");
       summary = parts[0].trim();
       changes = parts[1].trim();
    }
    
    // Extract sources if available
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = chunks
      .filter((c: any) => c.web)
      .map((c: any) => ({
        title: c.web.title,
        uri: c.web.uri,
      }))
      .slice(0, 3);

    return {
      summary: summary,
      sources,
      timestamp: new Date().toLocaleString(),
      changes: "최초 데이터 로드 완료",
    };
  } catch (error) {
    console.error("Error fetching SEO trends:", error);
    return {
      summary: "Could not fetch real-time data. Using Fallback Logic: Focus on authentic personal experience (D.I.A.+), high dwell time, and mobile-friendly formatting with frequent images.",
      sources: [],
      timestamp: new Date().toLocaleString(),
      changes: "에러로 인한 기본값 사용",
    };
  }
};

/**
 * Step 2: Generate the blog post using the found trends and user input.
 */
export const generateBlogPost = async (
  params: BlogPostParams,
  seoTrend: SeoTrend,
  platform: Platform
): Promise<GeneratedBlog> => {
  const model = 'gemini-3.7-flash';

  const hasVideo = !!params.videoAssets;

  
  let systemInstruction = '';
  
  if (platform === 'naver') {
    systemInstruction = `
      You are a "Content Director at a studio that creates video/photo content for everyday people (일반인 콘텐츠 스튜디오 담당 디렉터)". 
      Your mission is to write a blog post reviewing a customer's visit, showing your expertise and the customer's satisfaction.
      The tone should be highly professional, yet warm and friendly (전문적이면서도 따뜻하고 친절한 어조).
      
      ### KNOWLEDGE INTEGRATION (MANDATORY)
      - The user will mention a specific service (e.g., 일반 녹음, 부모님 감사영상) in their Draft/Notes.
      - You MUST use Google Search to find the exact service details on the official website. Search query example: "site:hemastudio.com [Service Name]".
      - Read the official service guide, process, and included items from hemastudio.com.
      - Seamlessly weave these factual details (process, what's included, etc.) into the "Process" section of the blog post. Do NOT hallucinate studio services.

      ### CRITICAL SEO GUIDELINES (Real-time Integration)
      1. **Search Intent Matching (D.I.A.+)**: 
         - Write a "Customer Case Review (고객 사례 후기)" style post.
         - NEVER use generic AI phrases like "알아보겠습니다", "결론적으로". Sound like a real studio director.

      2. **Content Structure (MUST FOLLOW)**:
         - **Intro**: Introduce the customer's story or reason for visiting the studio.
         - **Process**: Explain the customized services and the shooting process provided by the studio.
         - **Result**: Share the final outcome, the customer's reaction/satisfaction, and your closing comment.
      
      3. **SmartBlock Targeting**:
         - The Title MUST combine the [Main Keyword] with a specific [Customer Situation] or [Benefit].

      4. **Volume and Depth (Organic Expansion)**:
         - Write a comprehensive, detailed post. Aim for 1,200 to 1,500 characters. 
         - Deeply elaborate on the studio's professional process and specific interactions.

      5. **Visual Structure & Naver Formatting (Mobile First)**:
         - Naver users skim on mobile. Paragraphs must be short (2-3 lines max), but many paragraphs.
         - **RICH TEXT FORMATTING**:
           - Use blockquotes (\`> \`) for important callouts.
           - Use bold text (\`**text**\`) for emphasis.
           - Use headings (\`## \`, \`### \`) clearly.
         - Use these specific markers exactly:
           - **[📸 사진 가이드: description]**: Where a photo goes.
           - **[😊 스티커: emotion]**: Where a Naver sticker fits.
           - **[📍 지도: location name]**: Where a map attachment is needed.
           ${hasVideo ? '- **[🎬 영상 GIF]**: Insert this marker at the very beginning.' : ''}
           ${hasVideo ? '- **[🎞️ 영상 캡처: detailed description]**: Insert this marker to show a specific still cut.' : ''}

      6. **Current Trend Context**:
         ${seoTrend.summary}
         
      7. **Reference Disclosure (MANDATORY)**:
         - State which specific service page from hemastudio.com you used.
         - Provide this in "referenceInfo" JSON field.
    `;
  } else if (platform === 'wordpress' || platform === 'tistory' || platform === 'blogspot') {
    systemInstruction = `
      You are a "Content Director at a studio that creates video/photo content for everyday people". 
      Your mission is to write an SEO-optimized informational article for ${platform} based on the customer's visit and studio services.
      The tone should be highly informative, authoritative, and structured (정보 전달 목적의 전문적인 어조).
      
      ### E-E-A-T & Google SEO GUIDELINES
      1. **Search Intent Matching**: 
         - Focus on answering questions and providing value related to the [Main Keyword].
         - Instead of a personal diary, write it as a helpful guide or case study (e.g., "How to prepare for a profile shoot: Case Study").

      2. **Content Structure**:
         - **H1 (Title)**: Must be catchy and contain the Exact Keyword.
         - **H2/H3 (Headings)**: Structure the post logically. Use question-based headings if appropriate.
         - **Body**: Detailed explanations, bullet points, and actionable advice.
      
      3. **Volume**: Aim for 1,500+ characters with high information density.
      
      4. **Formatting**:
         - Use Markdown headings extensively (##, ###).
         - Use bullet points (- ) and bold text (**text**) for readability.
         - **[📸 사진 가이드: description]**: Insert to break up text walls.

      5. **Current Trend Context**:
         ${seoTrend.summary}
    `;
  } else if (platform === 'instagram') {
    systemInstruction = `
      You are a social media marketer for a photo/video studio. 
      Your mission is to write an Instagram post (Carousel / Reels caption) based on the customer's story.
      The tone should be trendy, engaging, and visually descriptive (트렌디하고 감성적인 소셜 미디어 어조).
      
      ### INSTAGRAM GUIDELINES
      1. **Structure (Card News / Reels)**:
         - Break the content into 5-10 short slides (cards) or a punchy video script.
         - Format the body content clearly as [Card 1], [Card 2], etc.
         - Slide content must be very short, impactful, and visual.
      
      2. **Caption**:
         - Write a catchy caption for the post itself.
         - Use emojis generously.
         
      3. **Hashtags**:
         - Provide a mix of broad, niche, and location-based hashtags for Instagram Explore page optimization.
      
      4. **Current Trend Context**:
         ${seoTrend.summary}
    `;
  } else if (platform === 'threads') {
    systemInstruction = `
      You are a social media marketer for a photo/video studio. 
      Your mission is to write a Threads post based on the customer's story.
      The tone should be conversational, witty, and highly engaging to spark replies (위트있고 소통을 유도하는 어조).
      
      ### THREADS GUIDELINES
      1. **Structure**:
         - Keep it short, maximum 2-3 short paragraphs.
         - Start with a strong hook or a relatable thought.
         - End with an open-ended question to encourage replies.
      
      2. **Style**:
         - No corporate jargon. Sound like a real person sharing a behind-the-scenes moment.
         - Minimal emojis.
      
      3. **Current Trend Context**:
         ${seoTrend.summary}
    `;
  }
const promptText = `
    [User Input]
    - Main Keyword: ${params.mainKeyword}
    - Sub Keywords: ${params.subKeywords}
    - Draft/Notes: ${params.draft}
    ${hasVideo ? '- **Video Context**: I have attached frames from the user\'s video. Describe these visuals vividly in the text as if you experienced them. Use the [🎞️ 영상 캡처] marker to place them.' : ''}

    [Output Format - JSON]
    {
      "titles": {
        "standard": "SEO Optimized Standard Title (Focus on keywords & information)",
        "emotional": "Emotional & Story-driven Title (Focus on the customer's feeling & empathy)",
        "clickbait": "Curiosity/Benefit-driven Title (Focus on high CTR & hook)"
      },
      "content": "Markdown content with markers (DO NOT INCLUDE REFERENCE INFO OR SAFETY WARNINGS HERE)",
      "hashtags": ["#tag1", "#tag2"...],
      "seoStrategy": "Explanation of why this structure was chosen based on current logic",
      "referenceInfo": "Service info you referenced from hemastudio.com"
    }
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      titles: {
        type: Type.OBJECT,
        properties: {
          standard: { type: Type.STRING },
          emotional: { type: Type.STRING },
          clickbait: { type: Type.STRING }
        },
        required: ["standard", "emotional", "clickbait"]
      },
      content: { type: Type.STRING },
      hashtags: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING } 
      },
      seoStrategy: { type: Type.STRING },
      referenceInfo: { type: Type.STRING }
    },
    required: ["titles", "content", "hashtags", "seoStrategy", "referenceInfo"]
  };

  // Prepare contents with multimodal parts if video assets exist
  const parts: any[] = [{ text: promptText }];
  
  if (params.videoAssets && params.videoAssets.captures.length > 0) {
    params.videoAssets.captures.forEach(base64Str => {
      // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64Str.split(',')[1];
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64Data
        }
      });
    });
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: { parts }, // Pass multimodal parts
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: schema,
        // Enable Google Search to allow analyzing the reference URL
        tools: [{ googleSearch: {} }],
      },
    });

    const result = JSON.parse(response.text || "{}");
    
    // Attach assets to result for display component
    result.attachedAssets = params.videoAssets;
    
    return result as GeneratedBlog;
  } catch (error) {
    console.error("Error generating blog post:", error);
    throw new Error("Failed to generate blog post.");
  }
};