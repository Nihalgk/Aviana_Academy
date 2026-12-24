import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.avianaacademy.in";

const PAGE_META = {
    "/": {
        title: "Aviana Academy | Premier Soft Skills & Corporate Training in Bangalore",
        description:
            "Aviana Academy provides expert soft skills, corporate training, leadership development, executive presence, communication, and behavioural skills programs in Bangalore for organizations, institutions, and working professionals.",
    },
    "/about-us": {
        title: "About Us | Aviana Academy Bangalore",
        description:
            "Learn about Aviana Academy, our founder, mission, and trusted track record delivering soft skills, leadership, and corporate training across Bangalore and India.",
    },
    "/our-services": {
        title: "Our Training Services | Aviana Academy Bangalore",
        description:
            "Explore Aviana Academy's corporate training, institutional programs, individual coaching, and image management services tailored for professionals and teams in Bangalore.",
    },
    "/corporate-training": {
        title: "Corporate Training Programs in Bangalore | Aviana Academy",
        description:
            "Customized corporate soft skills, leadership, communication, and team-building workshops in Bangalore designed to build high-performing organizations.",
    },
    "/institutional-training": {
        title: "Institutional & Campus-to-Corporate Training | Aviana Academy",
        description:
            "Student employability, campus-to-corporate readiness, communication, and leadership training programs for colleges and universities in Bangalore.",
    },
    "/individual-coaching": {
        title: "1-on-1 Executive & Soft Skills Coaching | Aviana Academy",
        description:
            "Personalized coaching in executive presence, communication, public speaking, interview preparation, and career growth for working professionals.",
    },
    "/image-management": {
        title: "Image Management & Personal Branding | Aviana Academy",
        description:
            "Build a powerful professional image with grooming, body language, business etiquette, and personal branding consulting at Aviana Academy Bangalore.",
    },
    "/gallery": {
        title: "Gallery & Training Moments | Aviana Academy Bangalore",
        description:
            "Photos and videos from Aviana Academy corporate workshops, institutional training sessions, and client testimonials across Bangalore.",
    },
    "/blog": {
        title: "Blog & Leadership Insights | Aviana Academy",
        description:
            "Read expert articles on corporate communication, executive presence, leadership development, and building a strong personal brand.",
    },
    "/blog/corporate-communication": {
        title: "Corporate Communication Strategies | Aviana Academy Blog",
        description:
            "Practical strategies to improve workplace communication, clarity, and collaboration for modern leaders and teams.",
    },
    "/blog/executive-presence": {
        title: "Building Executive Presence | Aviana Academy Blog",
        description:
            "Discover how to project confidence, credibility, and gravitas in meetings, presentations, and leadership roles.",
    },
    "/blog/personal-brand": {
        title: "How to Build Your Personal Brand | Aviana Academy Blog",
        description:
            "Actionable guidance on shaping an authentic, impactful personal brand that accelerates your career growth.",
    },
    "/contact": {
        title: "Contact Aviana Academy | Book Corporate Training in Bangalore",
        description:
            "Get in touch with Aviana Academy at World Trade Centre, Brigade Gateway, Bengaluru. Call +91 98457 39709 or send an inquiry on WhatsApp.",
    },
};

const upsertMeta = (selector, attr, key, content) => {
    let el = document.head.querySelector(selector);
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute("content", content);
};

const upsertCanonical = (href) => {
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
    }
    link.setAttribute("href", href);
};

export default function PageMeta() {
    const { pathname } = useLocation();

    useEffect(() => {
        const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
        const meta = PAGE_META[cleanPath] || PAGE_META["/"];
        const canonicalUrl = `${SITE_URL}${cleanPath}`;

        document.title = meta.title;
        upsertMeta('meta[name="title"]', "name", "title", meta.title);
        upsertMeta('meta[name="description"]', "name", "description", meta.description);
        upsertMeta('meta[property="og:title"]', "property", "og:title", meta.title);
        upsertMeta('meta[property="og:description"]', "property", "og:description", meta.description);
        upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
        upsertMeta('meta[property="twitter:title"]', "property", "twitter:title", meta.title);
        upsertMeta('meta[property="twitter:description"]', "property", "twitter:description", meta.description);
        upsertMeta('meta[property="twitter:url"]', "property", "twitter:url", canonicalUrl);
        upsertCanonical(canonicalUrl);
    }, [pathname]);

    return null;
}
