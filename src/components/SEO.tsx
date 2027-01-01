import { useEffect } from 'react';
import { PROFILE } from '../data/profileData';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export default function SEO({
  title = `${PROFILE.name} | Generative AI Engineer | LLM & RAG Developer`,
  description = PROFILE.summary,
  image = "/images/profile.jpg",
  url = "https://ravindrachavan-portfolio.vercel.app",
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    const setMetaTag = (attr: string, value: string, content: string) => {
      let element = document.head.querySelector(`meta[${attr}="${value}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, value);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMetaTag('name', 'description', description);

    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', image);
    setMetaTag('property', 'og:url', url);
    setMetaTag('property', 'og:site_name', `${PROFILE.name} Portfolio`);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', image);
    setMetaTag('name', 'twitter:url', url);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', url);

    let scriptElement = document.getElementById('jsonld-seo') as HTMLScriptElement | null;
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = 'jsonld-seo';
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": PROFILE.name,
      "jobTitle": PROFILE.headline,
      "email": PROFILE.emailHref,
      "telephone": PROFILE.phoneDisplay,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Pune",
        "addressRegion": "Maharashtra",
        "addressCountry": "IN"
      },
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": PROFILE.education.university
      },
      "worksFor": {
        "@type": "Organization",
        "name": "Pentagram Infotech Private Limited"
      },
      "url": url,
      "description": description,
      "knowsAbout": [
        "Generative AI",
        "Large Language Models (LLM)",
        "Retrieval-Augmented Generation (RAG)",
        "Agentic AI",
        "Python",
        "FastAPI",
        "LangChain",
        "LangGraph",
        "LlamaIndex",
        "AutoGen",
        "Amazon Bedrock",
        "Amazon OpenSearch",
        "OpenAI API",
        "Azure OpenAI",
        "Anthropic Claude API",
        "Google Gemini",
        "FAISS",
        "ChromaDB",
        "RAGAS",
        "LangSmith",
        "Docker",
        "AWS"
      ]
    };

    scriptElement.textContent = JSON.stringify(structuredData);
  }, [title, description, image, url]);

  return null;
}
