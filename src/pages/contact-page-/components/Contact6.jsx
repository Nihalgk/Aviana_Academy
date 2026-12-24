"use client";

import {
    Button,
    Checkbox,
    Input,
    Label,
    RadioGroup,
    RadioGroupItem,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    Textarea,
} from "@relume_io/relume-ui";
import React, { useState } from "react";
import { BiEnvelope, BiMap, BiPhone } from "react-icons/bi";

const WHATSAPP_NUMBER = "919845739709";

const TOPIC_LABELS = {
    "communication-skills": "Communication Skills",
    "interview-preparation": "Interview Preparation",
    "personality-development": "Personality Development",
    "leadership-managerial-skills": "Leadership & Managerial Skills",
    "public-speaking-presentations": "Public Speaking & Presentations",
    "emotional-intelligence": "Emotional Intelligence",
    "team-building-collaboration": "Team Building & Collaboration",
    "workplace-etiquette-professionalism": "Workplace Etiquette & Professionalism",
    "career-guidance-mentorship": "Career Guidance & Mentorship",
    "corporate-training-programs": "Corporate Training Programs",
    "customized-training-workshops": "Customized Training / Workshops",
    "other": "Other",
};

export function Contact6() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        topic: "",
        role: "",
        message: "",
        terms: false,
    });
    const [error, setError] = useState("");
    const [whatsappUrl, setWhatsappUrl] = useState("");

    const handleChange = (field) => (e) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
        if (error) setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const fullName = `${formData.firstName} ${formData.lastName}`.trim();
        if (!fullName) {
            setError("Please enter your name.");
            return;
        }
        if (!formData.phone.trim() && !formData.email.trim()) {
            setError("Please provide a phone number or email address.");
            return;
        }
        if (!formData.terms) {
            setError("Please agree to the Terms before sending.");
            return;
        }

        const lines = [
            "Hi Aviana Academy, I would like to submit an inquiry:",
            "",
            `*Name:* ${fullName}`,
            formData.email.trim() ? `*Email:* ${formData.email.trim()}` : null,
            formData.phone.trim() ? `*Phone:* ${formData.phone.trim()}` : null,
            formData.topic ? `*Interest:* ${TOPIC_LABELS[formData.topic] || formData.topic}` : null,
            formData.role ? `*Role:* ${formData.role}` : null,
            formData.message.trim() ? `*Message:* ${formData.message.trim()}` : null,
        ].filter((line) => line !== null);

        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
        setWhatsappUrl(url);
        setError("");
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <section id="aviana" className="px-[5%] py-8 md:py-12 lg:py-14">
            <div className="container grid grid-cols-1 items-start gap-y-12 md:grid-flow-row md:grid-cols-2 md:gap-x-12 lg:grid-flow-col lg:gap-x-20 lg:gap-y-16">
                <div>
                    <div className="mb-6 md:mb-8">

                        <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
                            Send your inquiry
                        </h2>
                        <p className="md:text-md">Tell us what brings you here today</p>
                    </div>
                    <div className="grid grid-cols-1 gap-4 py-2">
                        <div className="flex items-center gap-4">
                            <BiEnvelope className="size-6 flex-none" />
                            <a href="mailto:info@avianaacademy.in" className="hover:underline">
                                info@avianaacademy.in
                            </a>
                        </div>
                        <div className="flex items-center gap-4">
                            <BiPhone className="size-6 flex-none" />
                            <div className="flex flex-col">
                                <a href="tel:+919731532666" className="hover:underline">+91 9731532666</a>
                                <a href="tel:+919741904555" className="hover:underline">+91 9741904555</a>
                                <a href="tel:+919845739709" className="hover:underline">+91 9845739709</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <BiMap className="size-6 flex-none" />
                            <p>Bangalore, India</p>
                        </div>
                    </div>
                </div>
                <form
                    onSubmit={handleSubmit}
                    className="grid max-w-lg grid-cols-1 grid-rows-[auto_auto] gap-6"
                >
                    <div className="grid grid-cols-2 gap-6">
                        <div className="grid w-full items-center">
                            <Label htmlFor="firstName" className="mb-2">
                                First name *
                            </Label>
                            <Input
                                type="text"
                                id="firstName"
                                value={formData.firstName}
                                onChange={handleChange("firstName")}
                                required
                            />
                        </div>
                        <div className="grid w-full items-center">
                            <Label htmlFor="lastName" className="mb-2">
                                Last name
                            </Label>
                            <Input
                                type="text"
                                id="lastName"
                                value={formData.lastName}
                                onChange={handleChange("lastName")}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="grid w-full items-center">
                            <Label htmlFor="email" className="mb-2">
                                Email
                            </Label>
                            <Input
                                type="email"
                                id="email"
                                value={formData.email}
                                onChange={handleChange("email")}
                            />
                        </div>
                        <div className="grid w-full items-center">
                            <Label htmlFor="phone" className="mb-2">
                                Phone number
                            </Label>
                            <Input
                                type="tel"
                                id="phone"
                                value={formData.phone}
                                onChange={handleChange("phone")}
                            />
                        </div>
                    </div>
                    <div className="grid w-full items-center">
                        <Label className="mb-2">What interests you</Label>
                        <Select
                            value={formData.topic}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, topic: value }))}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select a topic" />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.entries(TOPIC_LABELS).map(([value, label]) => (
                                    <SelectItem key={value} value={value}>
                                        {label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid w-full items-center py-3 md:py-4">
                        <Label className="mb-3 md:mb-4">
                            How would you describe yourself
                        </Label>
                        <RadioGroup
                            value={formData.role}
                            onValueChange={(value) => setFormData((prev) => ({ ...prev, role: value }))}
                            className="grid grid-cols-2 gap-x-6 gap-y-3.5"
                        >
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Business leader" id="role_business_leader" />
                                <Label htmlFor="role_business_leader">Business leader</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="HR professional" id="role_hr_professional" />
                                <Label htmlFor="role_hr_professional">HR professional</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Team manager" id="role_team_manager" />
                                <Label htmlFor="role_team_manager">Team manager</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Executive coach" id="role_executive_coach" />
                                <Label htmlFor="role_executive_coach">Executive coach</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Consultant" id="role_consultant" />
                                <Label htmlFor="role_consultant">Consultant</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Other" id="role_other" />
                                <Label htmlFor="role_other">Other</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className="grid w-full items-center">
                        <Label htmlFor="message" className="mb-2">
                            Message
                        </Label>
                        <Textarea
                            id="message"
                            placeholder="Tell us more"
                            className="min-h-[11.25rem] overflow-auto"
                            value={formData.message}
                            onChange={handleChange("message")}
                        />
                    </div>
                    <div className="mb-3 flex items-center space-x-2 text-sm md:mb-4">
                        <Checkbox
                            id="terms"
                            checked={formData.terms}
                            onCheckedChange={(checked) => {
                                setFormData((prev) => ({ ...prev, terms: checked === true }));
                                if (error) setError("");
                            }}
                        />
                        <Label htmlFor="terms" className="cursor-pointer">
                            I agree to the Terms
                        </Label>
                    </div>
                    {error && (
                        <p className="text-sm font-medium text-red-600">{error}</p>
                    )}
                    {whatsappUrl && (
                        <p className="text-sm text-green-700">
                            WhatsApp opened with your inquiry. If it didn't open automatically,{" "}
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold underline"
                            >
                                click here to send it on WhatsApp
                            </a>
                            .
                        </p>
                    )}
                    <div>
                        <Button type="submit" title="Send via WhatsApp">
                            Send via WhatsApp
                        </Button>
                    </div>
                </form>
            </div>
        </section>
    );
}
