const fs = require('fs');
let content = fs.readFileSync('services/geminiService.ts', 'utf8');

const replacement = `
  let systemInstruction = '';
  
  if (platform === 'naver') {
    systemInstruction = \`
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
           - Use blockquotes (\\\`> \\\`) for important callouts.
           - Use bold text (\\\`**text**\\\`) for emphasis.
           - Use headings (\\\`## \\\`, \\\`### \\\`) clearly.
         - Use these specific markers exactly:
           - **[📸 사진 가이드: description]**: Where a photo goes.
           - **[😊 스티커: emotion]**: Where a Naver sticker fits.
           - **[📍 지도: location name]**: Where a map attachment is needed.
           \${hasVideo ? '- **[🎬 영상 GIF]**: Insert this marker at the very beginning.' : ''}
           \${hasVideo ? '- **[🎞️ 영상 캡처: detailed description]**: Insert this marker to show a specific still cut.' : ''}

      6. **Current Trend Context**:
         \${seoTrend.summary}
         
      7. **Reference Disclosure (MANDATORY)**:
         - State which specific service page from hemastudio.com you used.
         - Provide this in "referenceInfo" JSON field.
    \`;
  } else if (platform === 'wordpress' || platform === 'tistory' || platform === 'blogspot') {
    systemInstruction = \`
      You are a "Content Director at a studio that creates video/photo content for everyday people". 
      Your mission is to write an SEO-optimized informational article for \${platform} based on the customer's visit and studio services.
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
         \${seoTrend.summary}
    \`;
  } else if (platform === 'instagram') {
    systemInstruction = \`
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
         \${seoTrend.summary}
    \`;
  } else if (platform === 'threads') {
    systemInstruction = \`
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
         \${seoTrend.summary}
    \`;
  }
`;

const startIndex = content.indexOf('const systemInstruction = `');
const endIndex = content.indexOf('const promptText = `');

if (startIndex > -1 && endIndex > -1) {
  const newContent = content.substring(0, startIndex) + replacement + content.substring(endIndex);
  fs.writeFileSync('services/geminiService.ts', newContent);
}

