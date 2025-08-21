// src/pages/ResumeBuilder.jsx
import ReactDOM from "react-dom/client";
import React, { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  User,
  Briefcase,
  GraduationCap,
  Award,
  FileText,
  Wrench,
  Languages,
  Link as LinkIcon,
  Plus,
  Trash2,
  Download,
  Eye,
  X,
  Check,
} from "lucide-react";


const SCORE_WEIGHTS = {
  personalInfo: 15,
  experience: 30,
  education: 15,
  skills: 15,
  format: 10,
  content: 15
};

const STRONG_ACTION_VERBS = [
  "achieved", "improved", "developed", "managed", "created", "implemented",
  "designed", "launched", "increased", "decreased", "reduced", "optimized",
  "coordinated", "led", "mentored", "streamlined", "transformed", "pioneered",
  "spearheaded", "orchestrated", "engineered", "architected", "delivered"
];

const WEAK_WORDS = [
  "tried", "attempted", "worked", "helped", "assisted", "responsible for",
  "duties include", "various", "several", "some", "many"
];

// Initial form state
const initialFormState = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    title: "",
    summary: "",
    linkedIn: "",
    github: "",
    portfolio: "",
    twitter: "",
  },
  experience: [
    {
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
      // New detailed fields
      responsibilities: [""],
      achievements: [""],
      technologies: [""],
      teamSize: "",
      projectCount: "",
      keyProjects: [""],
    },
  ],
  education: [
    {
      school: "",
      degree: "",
      field: "",
      graduationDate: "",
      location: "",
      gpa: "",
    },
  ],
  skills: [""],
  softSkills: [""],
  certifications: [
    {
      name: "",
      issuer: "",
      date: "",
      url: "",
    },
  ],
  languages: [
    {
      language: "",
      proficiency: "",
    },
  ],
};

// Resume Preview Component
const ResumePreview = ({ formData }) => {
  return (
    <div
      id="resume-preview"
      className="bg-white p-10 mx-auto"
      style={{
        width: "795px",
        minHeight: "1122px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#2c3e50" }}>
          {formData.personalInfo.fullName}
        </h1>
        <p className="text-xl mb-3" style={{ color: "#34495e" }}>
          {formData.personalInfo.title}
        </p>
        <div
          className="flex justify-center gap-6 text-sm flex-wrap"
          style={{ color: "#7f8c8d" }}
        >
          {formData.personalInfo.email && (
            <span>{formData.personalInfo.email}</span>
          )}
          {formData.personalInfo.phone && (
            <span>{formData.personalInfo.phone}</span>
          )}
          {formData.personalInfo.location && (
            <span>{formData.personalInfo.location}</span>
          )}
        </div>
        {/* Social Links */}
        <div
          className="flex justify-center gap-6 text-sm mt-2"
          style={{ color: "#3498db" }}
        >
          {formData.personalInfo.linkedIn && (
            <a
              href={formData.personalInfo.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          )}
          {formData.personalInfo.github && (
            <a
              href={formData.personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          )}
          {formData.personalInfo.portfolio && (
            <a
              href={formData.personalInfo.portfolio}
              target="_blank"
              rel="noopener noreferrer"
            >
              Portfolio
            </a>
          )}
          {formData.personalInfo.twitter && (
            <a
              href={formData.personalInfo.twitter}
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          )}
        </div>
      </div>

      {/* Professional Summary */}
      {/* Professional Summary */}
      {formData.personalInfo.summary && (
        <div className="mb-6">
          <h2
            className="text-lg font-bold mb-3 pb-1"
            style={{
              borderBottom: "2px solid #3498db",
              color: "#2c3e50",
            }}
          >
            PROFESSIONAL SUMMARY
          </h2>
          <ul className="list-disc pl-5 space-y-1">
            {formData.personalInfo.summary.split("\n").map(
              (point, idx) =>
                point.trim() && (
                  <li
                    key={idx}
                    className="text-justify text-sm"
                    style={{ color: "#34495e" }}
                  >
                    {point.trim().startsWith("•")
                      ? point.trim().substring(1).trim()
                      : point.trim()}
                  </li>
                )
            )}
          </ul>
        </div>
      )}

      {/* Experience Section with Enhanced Details */}
      {formData.experience.length > 0 && formData.experience[0].company && (
        <div className="mb-6">
          <h2
            className="text-lg font-bold mb-3 pb-1"
            style={{
              borderBottom: "2px solid #3498db",
              color: "#2c3e50",
            }}
          >
            PROFESSIONAL EXPERIENCE
          </h2>
          {formData.experience.map((exp, index) => (
            <div key={index} className="mb-6">
              {/* Position & Duration */}
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-bold text-lg" style={{ color: "#2c3e50" }}>
                  {exp.position}
                </h3>
                <span className="text-sm" style={{ color: "#7f8c8d" }}>
                  {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                </span>
              </div>

              {/* Company & Location */}
              <div className="flex justify-between items-baseline mb-3">
                <p className="font-semibold" style={{ color: "#34495e" }}>
                  {exp.company}
                </p>
                <p className="text-sm" style={{ color: "#7f8c8d" }}>
                  {exp.location}
                </p>
              </div>

              {/* Description Points */}
              {exp.description && (
                <ul className="list-disc pl-5 mb-3 space-y-1">
                  {exp.description.split("\n").map(
                    (point, idx) =>
                      point.trim() && (
                        <li
                          key={idx}
                          className="text-sm"
                          style={{ color: "#34495e" }}
                        >
                          {point.trim().startsWith("•")
                            ? point.trim().substring(1).trim()
                            : point.trim()}
                        </li>
                      )
                  )}
                </ul>
              )}

              {/* Key Projects */}
              {exp.keyProjects?.length > 0 && exp.keyProjects[0] && (
                <div className="mb-2">
                  <p
                    className="text-sm font-semibold mb-1"
                    style={{ color: "#2c3e50" }}
                  >
                    Notable Projects:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    {exp.keyProjects.map(
                      (project, idx) =>
                        project && (
                          <li
                            key={idx}
                            className="text-sm"
                            style={{ color: "#34495e" }}
                          >
                            {project}
                          </li>
                        )
                    )}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              {exp.technologies?.length > 0 && exp.technologies[0] && (
                <div className="mb-2">
                  <p
                    className="text-sm font-semibold mb-1"
                    style={{ color: "#2c3e50" }}
                  >
                    Technologies Used:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map(
                      (tech, idx) =>
                        tech && (
                          <span
                            key={idx}
                            className="text-sm px-2 py-1 rounded"
                            style={{
                              backgroundColor: "#f0f7ff",
                              color: "#3498db",
                              border: "1px solid #bde0ff",
                            }}
                          >
                            {tech}
                          </span>
                        )
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills Section - Modified to show in categories */}
      {formData.skills.length > 0 && formData.skills[0] && (
        <div className="mb-6">
          <h2
            className="text-lg font-bold mb-3 pb-1"
            style={{
              borderBottom: "2px solid #3498db",
              color: "#2c3e50",
            }}
          >
            TECHNICAL SKILLS
          </h2>
          <ul className="pl-5 list-disc space-y-2">
            <li className="text-sm" style={{ color: "#34495e" }}>
              <span className="font-semibold">
                Programming Languages & Tools:
              </span>
              <div className="flex flex-wrap gap-2 mt-1">
                {formData.skills.map(
                  (skill, index) =>
                    skill && (
                      <span
                        key={index}
                        className="px-2 py-1 rounded text-sm"
                        style={{
                          backgroundColor: "#f0f7ff",
                          color: "#3498db",
                          border: "1px solid #bde0ff",
                        }}
                      >
                        {skill}
                      </span>
                    )
                )}
              </div>
            </li>
          </ul>
        </div>
      )}
      {formData.softSkills?.length > 0 && formData.softSkills[0] && (
        <div className="mb-6">
          <h2
            className="text-lg font-bold mb-3 pb-1"
            style={{
              borderBottom: "2px solid #3498db",
              color: "#2c3e50",
            }}
          >
            SOFT SKILLS
          </h2>
          <div className="flex flex-wrap gap-2">
            {formData.softSkills.map(
              (skill, index) =>
                skill && (
                  <span
                    key={index}
                    className="px-2 py-1 rounded text-sm"
                    style={{
                      backgroundColor: "#fff3e0",
                      color: "#f57c00",
                      border: "1px solid #ffe0b2",
                    }}
                  >
                    {skill}
                  </span>
                )
            )}
          </div>
        </div>
      )}

      {/* Education Section - Added bullet points for details */}
      {formData.education.length > 0 && formData.education[0].school && (
        <div className="mb-6">
          <h2
            className="text-lg font-bold mb-3 pb-1"
            style={{
              borderBottom: "2px solid #3498db",
              color: "#2c3e50",
            }}
          >
            EDUCATION
          </h2>
          {formData.education.map((edu, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold" style={{ color: "#2c3e50" }}>
                  {edu.degree} {edu.field && `in ${edu.field}`}
                </h3>
                <span className="text-sm" style={{ color: "#7f8c8d" }}>
                  {edu.graduationDate}
                </span>
              </div>
              <ul className="list-disc pl-5">
                <li className="text-sm" style={{ color: "#34495e" }}>
                  {edu.school}, {edu.location}
                </li>
                {edu.gpa && (
                  <li className="text-sm" style={{ color: "#34495e" }}>
                    GPA: {edu.gpa}
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Skills Section */}
      {formData.skills.length > 0 && formData.skills[0] && (
        <div className="mb-6">
          <h2
            className="text-lg font-bold mb-3 pb-1"
            style={{
              borderBottom: "2px solid #3498db",
              color: "#2c3e50",
            }}
          >
            TECHNICAL SKILLS
          </h2>
          <div className="flex flex-wrap gap-2">
            {formData.skills.map(
              (skill, index) =>
                skill && (
                  <span
                    key={index}
                    className="px-2 py-1 rounded"
                    style={{
                      backgroundColor: "#f0f7ff",
                      color: "#3498db",
                      border: "1px solid #bde0ff",
                    }}
                  >
                    {skill}
                  </span>
                )
            )}
          </div>
        </div>
      )}

      {/* Certifications Section */}
      {formData.certifications.length > 0 &&
        formData.certifications[0].name && (
          <div className="mb-6">
            <h2
              className="text-lg font-bold mb-3 pb-1"
              style={{
                borderBottom: "2px solid #3498db",
                color: "#2c3e50",
              }}
            >
              CERTIFICATIONS
            </h2>
            {formData.certifications.map((cert, index) => (
              <div key={index} className="mb-3">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold" style={{ color: "#2c3e50" }}>
                    {cert.name}
                  </h3>
                  <span className="text-sm" style={{ color: "#7f8c8d" }}>
                    {cert.date}
                  </span>
                </div>
                <p className="text-sm" style={{ color: "#34495e" }}>
                  {cert.issuer}
                </p>
                {cert.url && (
                  <a
                    href={cert.url}
                    className="text-sm hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#3498db" }}
                  >
                    View Credential
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

      {/* Languages Section */}
      {formData.languages.length > 0 && formData.languages[0].language && (
        <div>
          <h2
            className="text-lg font-bold mb-3 pb-1"
            style={{
              borderBottom: "2px solid #3498db",
              color: "#2c3e50",
            }}
          >
            LANGUAGES
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {formData.languages.map((lang, index) => (
              <div
                key={index}
                className="flex items-center justify-start gap-4"
              >
                <span className="font-semibold" style={{ color: "#2c3e50" }}>
                  {lang.language}
                </span>
                <span
                  className="text-sm px-2 py-1 rounded"
                  style={{
                    backgroundColor: "#f0f7ff",
                    color: "#3498db",
                  }}
                >
                  {lang.proficiency}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
// Main ResumeBuilder Component
const ResumeBuilder = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const [showPreview, setShowPreview] = useState(false);
  const previewRef = useRef(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  // Initialize form data from localStorage or use initial state
  const [formData, setFormData] = useState(() => {
    const savedData = localStorage.getItem("resumeFormData");
    return savedData ? JSON.parse(savedData) : initialFormState;
  });

  // Save form data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("resumeFormData", JSON.stringify(formData));
  }, [formData]);

  // Form Handlers
  const handleInputChange = (section, index, field, value) => {
    setFormData((prev) => {
      if (Array.isArray(prev[section])) {
        const newArray = [...prev[section]];
        if (typeof newArray[index] === "object") {
          newArray[index] = { ...newArray[index], [field]: value };
        } else {
          newArray[index] = value;
        }
        return { ...prev, [section]: newArray };
      }
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value,
        },
      };
    });
  };

  const addArrayItem = (section, template) => {
    setFormData(prev => {
      const currentSection = prev[section] || [];
      return {
        ...prev,
        [section]: Array.isArray(currentSection) ? [...currentSection, template] : [template]
      };
    });
  };

  const removeArrayItem = (section, index) => {
    if (formData[section].length > 1) {
      setFormData((prev) => ({
        ...prev,
        [section]: prev[section].filter((_, i) => i !== index),
      }));
    }
  };

  // Calculate ATS Score
  const calculateATSScore = () => {
    let score = 0;

    // Personal Info (20 points)
    const personalFields = Object.values(formData.personalInfo).filter(
      Boolean
    ).length;
    score += (personalFields / 6) * 20;

    // Experience (30 points)
    const experienceScore = formData.experience.reduce((acc, exp) => {
      const filledFields = Object.values(exp).filter(Boolean).length;
      return acc + (filledFields / 7) * (30 / formData.experience.length);
    }, 0);
    score += experienceScore;

    // Education (20 points)
    const educationScore = formData.education.reduce((acc, edu) => {
      const filledFields = Object.values(edu).filter(Boolean).length;
      return acc + (filledFields / 6) * (20 / formData.education.length);
    }, 0);
    score += educationScore;

    // Skills and others (30 points)
    const skillsScore = formData.skills.filter(Boolean).length * 2;
    const certsScore =
      formData.certifications.filter((cert) => cert.name).length * 2;
    const langScore =
      formData.languages.filter((lang) => lang.language).length * 2;
    score += Math.min(30, skillsScore + certsScore + langScore);

    return Math.round(score);
  };

  // Generate PDF
  // Update the generatePDF function with this simplified version
  const generatePDF = async () => {
    if (isGeneratingPDF) return;
  
    try {
      setIsGeneratingPDF(true);
  
      const pdf = new jsPDF({
        format: "a4",
        unit: "pt",
        orientation: "portrait",
      });
  
      // Document settings
      const margin = 50;
      let y = 40;
      const pageWidth = pdf.internal.pageSize.width;
      const contentWidth = pageWidth - 2 * margin;
  
      // Colors
      const primaryColor = [44, 62, 80]; // #2c3e50
      const secondaryColor = [52, 152, 219]; // #3498db
      const textColor = [52, 73, 94]; // #34495e
      const subtleColor = [127, 140, 141]; // #7f8c8d
  
      // Utility functions
      const setColor = (color) => {
        pdf.setTextColor(color[0], color[1], color[2]);
      };
  
      const addSectionTitle = (title) => {
        y += 20;
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(12);
        setColor(primaryColor);
        pdf.text(title.toUpperCase(), margin, y);
        y += 5;
  
        // Add underline
        pdf.setDrawColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
        pdf.setLineWidth(1.5);
        pdf.line(margin, y, pageWidth - margin, y);
        y += 15;
      };
  
      const addBulletPoint = (text, indent = 0) => {
        if (!text.trim()) return;
  
        const bulletIndent = margin + indent;
        const maxWidth = contentWidth - indent - 15;
        const lines = pdf.splitTextToSize(text.trim(), maxWidth);
  
        pdf.circle(bulletIndent + 3, y - 3, 1, 'F');
        pdf.text(lines, bulletIndent + 10, y);
        y += lines.length * 14;
      };
  
      const formatDate = (date) => {
        if (!date) return "";
        const [year, month] = date.split("-");
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        return `${monthNames[parseInt(month) - 1]} ${year}`;
      };
  
      const checkNewPage = (requiredSpace) => {
        const pageHeight = pdf.internal.pageSize.height;
        if (y + requiredSpace > pageHeight - margin) {
          pdf.addPage();
          y = margin;
          return true;
        }
        return false;
      };
  
      // Header Section
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(24);
      setColor(primaryColor);
      const nameWidth = pdf.getTextWidth(formData.personalInfo.fullName);
      pdf.text(formData.personalInfo.fullName, (pageWidth - nameWidth) / 2, y);
  
      y += 25;
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(16);
      setColor(secondaryColor);
      const titleWidth = pdf.getTextWidth(formData.personalInfo.title);
      pdf.text(formData.personalInfo.title, (pageWidth - titleWidth) / 2, y);
  
      // Contact Info
      y += 20;
      pdf.setFontSize(10);
      setColor(subtleColor);
  
      const contactItems = [];
      if (formData.personalInfo.email) contactItems.push(formData.personalInfo.email);
      if (formData.personalInfo.phone) contactItems.push(formData.personalInfo.phone);
      if (formData.personalInfo.location) contactItems.push(formData.personalInfo.location);
  
      const contactInfo = contactItems.join(" • ");
      const contactWidth = pdf.getTextWidth(contactInfo);
      pdf.text(contactInfo, (pageWidth - contactWidth) / 2, y);
  
      // Social Links
      y += 15;
      pdf.setFontSize(10);
      setColor(secondaryColor);
  
      const socialLinks = [];
      if (formData.personalInfo.linkedIn) socialLinks.push("LinkedIn");
      if (formData.personalInfo.github) socialLinks.push("GitHub");
      if (formData.personalInfo.portfolio) socialLinks.push("Portfolio");
      if (formData.personalInfo.twitter) socialLinks.push("Twitter");
  
      const socialText = socialLinks.join(" • ");
      const socialWidth = pdf.getTextWidth(socialText);
      const socialX = (pageWidth - socialWidth) / 2;
      pdf.text(socialText, socialX, y);
  
      // Add clickable links
      let currentX = socialX;
      socialLinks.forEach((text, i) => {
        const textWidth = pdf.getTextWidth(text);
        const bulletWidth = pdf.getTextWidth(" • ");
        
        let url = "";
        switch(text) {
          case "LinkedIn": url = formData.personalInfo.linkedIn; break;
          case "GitHub": url = formData.personalInfo.github; break;
          case "Portfolio": url = formData.personalInfo.portfolio; break;
          case "Twitter": url = formData.personalInfo.twitter; break;
        }
        
        pdf.link(currentX, y - 10, textWidth, 14, { 
          url: url.startsWith("http") ? url : `https://${url}` 
        });
        currentX += textWidth + (i < socialLinks.length - 1 ? bulletWidth : 0);
      });
  
      y += 20;
  
      // Professional Summary
      if (formData.personalInfo.summary) {
        addSectionTitle("PROFESSIONAL SUMMARY");
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        setColor(textColor);
  
        formData.personalInfo.summary.split("\n").forEach((point) => {
          if (point.trim()) {
            checkNewPage(20);
            addBulletPoint(point);
          }
        });
      }
  
      // Experience Section
      if (formData.experience.length > 0 && formData.experience[0].company) {
        checkNewPage(60);
        addSectionTitle("PROFESSIONAL EXPERIENCE");
  
        formData.experience.forEach((exp, index) => {
          if (index > 0) y += 10;
          checkNewPage(100);
  
          // Position & Company
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(11);
          setColor(primaryColor);
          pdf.text(exp.position, margin, y);
  
          // Date
          const dateText = `${formatDate(exp.startDate)} - ${exp.current ? "Present" : formatDate(exp.endDate)}`;
          const dateWidth = pdf.getTextWidth(dateText);
          pdf.setFont("helvetica", "normal");
          setColor(subtleColor);
          pdf.text(dateText, pageWidth - margin - dateWidth, y);
  
          y += 15;
  
          // Company & Location
          pdf.setFont("helvetica", "normal");
          setColor(textColor);
          pdf.text(exp.company, margin, y);
  
          if (exp.location) {
            const locationWidth = pdf.getTextWidth(exp.location);
            pdf.text(exp.location, pageWidth - margin - locationWidth, y);
          }
  
          y += 15;
  
          // Description
          setColor(textColor);
          pdf.setFontSize(10);
          if (exp.description) {
            exp.description.split("\n").forEach((point) => {
              if (point.trim()) {
                checkNewPage(20);
                addBulletPoint(point, 10);
              }
            });
          }
  
          // Technologies
          if (exp.technologies?.length > 0 && exp.technologies[0]) {
            checkNewPage(40);
            y += 5;
            pdf.setFont("helvetica", "bold");
            pdf.text("Technologies:", margin, y);
            y += 15;
  
            const techArray = exp.technologies.filter(Boolean);
            pdf.setFont("helvetica", "normal");
            let techLine = "";
            let lineWidth = 0;
  
            techArray.forEach((tech, i) => {
              const techText = i === techArray.length - 1 ? tech : tech + ", ";
              const techWidth = pdf.getTextWidth(techText);
  
              if (lineWidth + techWidth > contentWidth) {
                pdf.text(techLine, margin, y);
                y += 15;
                techLine = techText;
                lineWidth = techWidth;
              } else {
                techLine += techText;
                lineWidth += techWidth;
              }
            });
  
            if (techLine) {
              pdf.text(techLine, margin, y);
              y += 15;
            }
          }
        });
      }
  
      // Education Section
      if (formData.education.length > 0 && formData.education[0].school) {
        checkNewPage(60);
        addSectionTitle("EDUCATION");
  
        formData.education.forEach((edu, index) => {
          if (index > 0) y += 10;
          checkNewPage(60);
  
          // Degree
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(11);
          setColor(primaryColor);
          const degreeText = `${edu.degree}${edu.field ? ` in ${edu.field}` : ""}`;
          pdf.text(degreeText, margin, y);
  
          // Graduation Date
          if (edu.graduationDate) {
            const gradDate = formatDate(edu.graduationDate);
            const dateWidth = pdf.getTextWidth(gradDate);
            pdf.setFont("helvetica", "normal");
            setColor(subtleColor);
            pdf.text(gradDate, pageWidth - margin - dateWidth, y);
          }
  
          y += 15;
  
          // School & Location
          pdf.setFont("helvetica", "normal");
          setColor(textColor);
          pdf.text(edu.school, margin, y);
  
          if (edu.location) {
            const locationWidth = pdf.getTextWidth(edu.location);
            pdf.text(edu.location, pageWidth - margin - locationWidth, y);
          }
  
          if (edu.gpa) {
            y += 15;
            pdf.text(`GPA: ${edu.gpa}`, margin, y);
          }
  
          y += 15;
        });
      }
  
      // Skills Section
      if (formData.skills.length > 0 && formData.skills[0]) {
        checkNewPage(60);
        addSectionTitle("TECHNICAL SKILLS");
  
        const skillsArray = formData.skills.filter(Boolean);
        let skillLine = "";
        let lineWidth = 0;
  
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        setColor(textColor);
  
        skillsArray.forEach((skill, i) => {
          const skillText = i === skillsArray.length - 1 ? skill : skill + " • ";
          const skillWidth = pdf.getTextWidth(skillText);
  
          if (lineWidth + skillWidth > contentWidth) {
            pdf.text(skillLine, margin, y);
            y += 15;
            skillLine = skillText;
            lineWidth = skillWidth;
          } else {
            skillLine += skillText;
            lineWidth += skillWidth;
          }
        });
  
        if (skillLine) {
          pdf.text(skillLine, margin, y);
          y += 15;
        }
      }
  
      // Soft Skills Section
      if (formData.softSkills.length > 0 && formData.softSkills[0]) {
        checkNewPage(60);
        addSectionTitle("SOFT SKILLS");
  
        const softSkillsArray = formData.softSkills.filter(Boolean);
        let skillLine = "";
        let lineWidth = 0;
  
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        setColor(textColor);
  
        softSkillsArray.forEach((skill, i) => {
          const skillText = i === softSkillsArray.length - 1 ? skill : skill + " • ";
          const skillWidth = pdf.getTextWidth(skillText);
  
          if (lineWidth + skillWidth > contentWidth) {
            pdf.text(skillLine, margin, y);
            y += 15;
            skillLine = skillText;
            lineWidth = skillWidth;
          } else {
            skillLine += skillText;
            lineWidth += skillWidth;
          }
        });
  
        if (skillLine) {
          pdf.text(skillLine, margin, y);
          y += 15;
        }
      }
  
      // Certifications Section
      if (formData.certifications.length > 0 && formData.certifications[0].name) {
        checkNewPage(60);
        addSectionTitle("CERTIFICATIONS");
  
        formData.certifications.forEach((cert, index) => {
          if (index > 0) y += 10;
          checkNewPage(60);
  
          // Certification Name
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(11);
          setColor(primaryColor);
          pdf.text(cert.name, margin, y);
  
          // Date
          if (cert.date) {
            const certDate = formatDate(cert.date);
            const dateWidth = pdf.getTextWidth(certDate);
            pdf.setFont("helvetica", "normal");
            setColor(subtleColor);
            pdf.text(certDate, pageWidth - margin - dateWidth, y);
          }
  
          y += 15;
  
          // Issuer
          pdf.setFont("helvetica", "normal");
          setColor(textColor);
          pdf.text(cert.issuer, margin, y);
  
          // URL
          if (cert.url) {
            y += 15;
            setColor(secondaryColor);
            const urlText = "View Credential";
            pdf.text(urlText, margin, y);
            pdf.link(margin, y - 10, pdf.getTextWidth(urlText), 14, {
              url: cert.url.startsWith("http") ? cert.url : `https://${cert.url}`,
            });
          }
  
          y += 15;
        });
      }
  
      // Languages Section
      if (formData.languages.length > 0 && formData.languages[0].language) {
        checkNewPage(60);
        addSectionTitle("LANGUAGES");
  
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        setColor(textColor);
  
        formData.languages.forEach((lang, index) => {
          if (index > 0) y += 10;
          checkNewPage(20);
          pdf.text(`${lang.language}: ${lang.proficiency}`, margin, y);
        });
      }
  
      // Save the PDF
      const filename = formData.personalInfo.fullName
        ? `${formData.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.pdf`
        : "Resume.pdf";
  
      pdf.save(filename);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };
  // Get the score color
  const getScoreColor = (score) => {
    if (score >= 90) return "text-green-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="py-8">
            <h1 className="text-3xl font-bold mb-2">Create Your Resume</h1>
            <p className="text-slate-600">
              Fill in your details below to generate your ATS-optimized resume
            </p>
          </div>

          <Tabs defaultValue="personal" className="space-y-6">
           

            {/* Form sections will go here */}
            {/* Personal Information Tab */}
            <TabsContent value="personal">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>
                    Add your personal and contact details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        value={formData.personalInfo.fullName}
                        onChange={(e) =>
                          handleInputChange(
                            "personalInfo",
                            null,
                            "fullName",
                            e.target.value
                          )
                        }
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="title">Professional Title</Label>
                      <Input
                        id="title"
                        value={formData.personalInfo.title}
                        onChange={(e) =>
                          handleInputChange(
                            "personalInfo",
                            null,
                            "title",
                            e.target.value
                          )
                        }
                        placeholder="Senior Software Engineer"
                      />
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.personalInfo.email}
                        onChange={(e) =>
                          handleInputChange(
                            "personalInfo",
                            null,
                            "email",
                            e.target.value
                          )
                        }
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={formData.personalInfo.phone}
                        onChange={(e) =>
                          handleInputChange(
                            "personalInfo",
                            null,
                            "phone",
                            e.target.value
                          )
                        }
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.personalInfo.location}
                        onChange={(e) =>
                          handleInputChange(
                            "personalInfo",
                            null,
                            "location",
                            e.target.value
                          )
                        }
                        placeholder="City, State"
                      />
                    </div>

                    {/* Social Media Links */}
                    <div className="space-y-2">
                      <Label htmlFor="linkedIn">LinkedIn Profile</Label>
                      <Input
                        id="linkedIn"
                        value={formData.personalInfo.linkedIn}
                        onChange={(e) =>
                          handleInputChange(
                            "personalInfo",
                            null,
                            "linkedIn",
                            e.target.value
                          )
                        }
                        placeholder="linkedin.com/in/username"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="github">GitHub Profile</Label>
                      <Input
                        id="github"
                        value={formData.personalInfo.github}
                        onChange={(e) =>
                          handleInputChange(
                            "personalInfo",
                            null,
                            "github",
                            e.target.value
                          )
                        }
                        placeholder="github.com/username"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="portfolio">Portfolio Website</Label>
                      <Input
                        id="portfolio"
                        value={formData.personalInfo.portfolio}
                        onChange={(e) =>
                          handleInputChange(
                            "personalInfo",
                            null,
                            "portfolio",
                            e.target.value
                          )
                        }
                        placeholder="yourportfolio.com"
                      />
                    </div>
                  </div>

                  {/* Professional Summary */}
                  <div className="space-y-2">
                    <Label htmlFor="summary">Professional Summary</Label>
                    <Textarea
                      id="summary"
                      value={formData.personalInfo.summary}
                      onChange={(e) =>
                        handleInputChange(
                          "personalInfo",
                          null,
                          "summary",
                          e.target.value
                        )
                      }
                      placeholder="Write a compelling professional summary that highlights your key achievements and career objectives..."
                      className="h-32 resize-none"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Experience Tab */}
            <TabsContent value="experience">
              <Card>
                <CardHeader>
                  <CardTitle>Work Experience</CardTitle>
                  <CardDescription>
                    Add your professional experience, starting with the most
                    recent
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {formData.experience.map((exp, index) => (
                    <div
                      key={index}
                      className="space-y-4 p-4 border rounded-lg"
                    >
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold">
                          Experience {index + 1}
                        </h3>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeArrayItem("experience", index)}
                          disabled={formData.experience.length === 1}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Company Name</Label>
                          <Input
                            value={exp.company}
                            onChange={(e) =>
                              handleInputChange(
                                "experience",
                                index,
                                "company",
                                e.target.value
                              )
                            }
                            placeholder="Company Name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Position</Label>
                          <Input
                            value={exp.position}
                            onChange={(e) =>
                              handleInputChange(
                                "experience",
                                index,
                                "position",
                                e.target.value
                              )
                            }
                            placeholder="Job Title"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Location</Label>
                          <Input
                            value={exp.location}
                            onChange={(e) =>
                              handleInputChange(
                                "experience",
                                index,
                                "location",
                                e.target.value
                              )
                            }
                            placeholder="City, State"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Start Date</Label>
                          <Input
                            type="month"
                            value={exp.startDate}
                            onChange={(e) =>
                              handleInputChange(
                                "experience",
                                index,
                                "startDate",
                                e.target.value
                              )
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Label>Current Position</Label>
                            <Switch
                              checked={exp.current}
                              onCheckedChange={(checked) =>
                                handleInputChange(
                                  "experience",
                                  index,
                                  "current",
                                  checked
                                )
                              }
                            />
                          </div>
                        </div>
                        {!exp.current && (
                          <div className="space-y-2">
                            <Label>End Date</Label>
                            <Input
                              type="month"
                              value={exp.endDate}
                              onChange={(e) =>
                                handleInputChange(
                                  "experience",
                                  index,
                                  "endDate",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                          value={exp.description}
                          onChange={(e) =>
                            handleInputChange(
                              "experience",
                              index,
                              "description",
                              e.target.value
                            )
                          }
                          placeholder="• Describe your achievements and responsibilities
• Use bullet points and numbers to highlight accomplishments
• Include relevant keywords from the job description"
                          className="h-32 resize-none"
                        />
                      </div>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      addArrayItem("experience", {
                        company: "",
                        position: "",
                        location: "",
                        startDate: "",
                        endDate: "",
                        current: false,
                        description: "",
                      })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add Experience
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Education Tab */}
            <TabsContent value="education">
              <Card>
                <CardHeader>
                  <CardTitle>Education</CardTitle>
                  <CardDescription>
                    Add your educational background
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {formData.education.map((edu, index) => (
                    <div
                      key={index}
                      className="space-y-4 p-4 border rounded-lg"
                    >
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold">Education {index + 1}</h3>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeArrayItem("education", index)}
                          disabled={formData.education.length === 1}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>School Name</Label>
                          <Input
                            value={edu.school}
                            onChange={(e) =>
                              handleInputChange(
                                "education",
                                index,
                                "school",
                                e.target.value
                              )
                            }
                            placeholder="University Name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Degree</Label>
                          <Input
                            value={edu.degree}
                            onChange={(e) =>
                              handleInputChange(
                                "education",
                                index,
                                "degree",
                                e.target.value
                              )
                            }
                            placeholder="Bachelor's, Master's, etc."
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Field of Study</Label>
                          <Input
                            value={edu.field}
                            onChange={(e) =>
                              handleInputChange(
                                "education",
                                index,
                                "field",
                                e.target.value
                              )
                            }
                            placeholder="Computer Science"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Graduation Date</Label>
                          <Input
                            type="month"
                            value={edu.graduationDate}
                            onChange={(e) =>
                              handleInputChange(
                                "education",
                                index,
                                "graduationDate",
                                e.target.value
                              )
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Location</Label>
                          <Input
                            value={edu.location}
                            onChange={(e) =>
                              handleInputChange(
                                "education",
                                index,
                                "location",
                                e.target.value
                              )
                            }
                            placeholder="City, State"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>GPA (Optional)</Label>
                          <Input
                            value={edu.gpa}
                            onChange={(e) =>
                              handleInputChange(
                                "education",
                                index,
                                "gpa",
                                e.target.value
                              )
                            }
                            placeholder="8.3"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      addArrayItem("education", {
                        school: "",
                        degree: "",
                        field: "",
                        graduationDate: "",
                        location: "",
                        gpa: "",
                      })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add Education
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Skills Tab */}
            <TabsContent value="skills">
              <Card>
                <CardHeader>
                  <CardTitle>Skills</CardTitle>
                  <CardDescription>
                    Add your technical and professional skills
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {formData?.skills?.map((skill, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={skill}
                        onChange={(e) =>
                          handleInputChange(
                            "skills",
                            index,
                            null,
                            e.target.value
                          )
                        }
                        placeholder="Enter a skill (e.g., JavaScript, Project Management)"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeArrayItem("skills", index)}
                        disabled={formData.skills.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => addArrayItem("skills", "")}
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add Skill
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="softSkills">
              <Card>
                <CardHeader>
                  <CardTitle>Soft Skills</CardTitle>
                  <CardDescription>
                    Add your interpersonal and transferable skills
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {formData?.softSkills?.map((skill, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={skill}
                        onChange={(e) =>
                          handleInputChange(
                            "softSkills",
                            index,
                            null,
                            e.target.value
                          )
                        }
                        placeholder="Enter a soft skill (e.g., Leadership, Communication)"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeArrayItem("softSkills", index)}
                        disabled={formData.softSkills.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => addArrayItem("softSkills", "")}
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add Soft Skill
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Certifications Tab */}
            <TabsContent value="certifications">
              <Card>
                <CardHeader>
                  <CardTitle>Certifications</CardTitle>
                  <CardDescription>
                    Add your professional certifications and licenses
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {formData.certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="space-y-4 p-4 border rounded-lg"
                    >
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold">
                          Certification {index + 1}
                        </h3>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() =>
                            removeArrayItem("certifications", index)
                          }
                          disabled={formData.certifications.length === 1}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Certification Name</Label>
                          <Input
                            value={cert.name}
                            onChange={(e) =>
                              handleInputChange(
                                "certifications",
                                index,
                                "name",
                                e.target.value
                              )
                            }
                            placeholder="AWS Certified Solutions Architect"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Issuing Organization</Label>
                          <Input
                            value={cert.issuer}
                            onChange={(e) =>
                              handleInputChange(
                                "certifications",
                                index,
                                "issuer",
                                e.target.value
                              )
                            }
                            placeholder="Amazon Web Services"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Date Obtained</Label>
                          <Input
                            type="month"
                            value={cert.date}
                            onChange={(e) =>
                              handleInputChange(
                                "certifications",
                                index,
                                "date",
                                e.target.value
                              )
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Credential URL (Optional)</Label>
                          <Input
                            value={cert.url}
                            onChange={(e) =>
                              handleInputChange(
                                "certifications",
                                index,
                                "url",
                                e.target.value
                              )
                            }
                            placeholder="https://credential-url.com"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      addArrayItem("certifications", {
                        name: "",
                        issuer: "",
                        date: "",
                        url: "",
                      })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add Certification
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Languages Tab */}
            <TabsContent value="languages">
              <Card>
                <CardHeader>
                  <CardTitle>Languages</CardTitle>
                  <CardDescription>
                    Add languages you know and your proficiency level
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {formData.languages.map((lang, index) => (
                    <div key={index} className="flex gap-4 items-end">
                      <div className="flex-1 space-y-2">
                        <Label>Language</Label>
                        <Input
                          value={lang.language}
                          onChange={(e) =>
                            handleInputChange(
                              "languages",
                              index,
                              "language",
                              e.target.value
                            )
                          }
                          placeholder="English"
                        />
                      </div>
                      <div className="flex-1 space-y-2">
                        <Label>Proficiency</Label>
                        <Select
                          value={lang.proficiency}
                          onValueChange={(value) =>
                            handleInputChange(
                              "languages",
                              index,
                              "proficiency",
                              value
                            )
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Native">Native</SelectItem>
                            <SelectItem value="Fluent">Fluent</SelectItem>
                            <SelectItem value="Advanced">Advanced</SelectItem>
                            <SelectItem value="Intermediate">
                              Intermediate
                            </SelectItem>
                            <SelectItem value="Basic">Basic</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeArrayItem("languages", index)}
                        disabled={formData.languages.length === 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      addArrayItem("languages", {
                        language: "",
                        proficiency: "",
                      })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add Language
                  </Button>
                </CardContent>
              </Card>
              <h2>Add All Sections</h2>
            </TabsContent>
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2 mb-32">
              <TabsTrigger value="personal" className="gap-2">
                <User className="w-4 h-4" /> Personal
              </TabsTrigger>
              <TabsTrigger value="experience" className="gap-2">
                <Briefcase className="w-4 h-4" /> Experience
              </TabsTrigger>
              <TabsTrigger value="education" className="gap-2">
                <GraduationCap className="w-4 h-4" /> Education
              </TabsTrigger>
              <TabsTrigger value="skills" className="gap-2">
                <Wrench className="w-4 h-4" /> Skills
              </TabsTrigger>
              <TabsTrigger value="softSkills" className="gap-2">
                <FileText className="w-4 h-4" /> Soft Skills
              </TabsTrigger>
              <TabsTrigger value="certifications" className="gap-2">
                <Award className="w-4 h-4" /> Certificates
              </TabsTrigger>
              <TabsTrigger value="languages" className="gap-2">
                <Languages className="w-4 h-4" /> Languages
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Preview Modal */}
          {showPreview && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
              <div className="bg-white p-8 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">Resume Preview</h2>
                    <p className="text-sm text-slate-600">
                      Preview your resume before downloading
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowPreview(false)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <div className="bg-gray-100 p-4 rounded-lg">
                  <div className="bg-white shadow-lg rounded-lg">
                    <ResumePreview formData={formData} />
                  </div>
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowPreview(false)}
                  >
                    Close
                  </Button>
                  <Button
                    onClick={generatePDF}
                    disabled={isGeneratingPDF}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {isGeneratingPDF ? (
                      <span>Generating...</span>
                    ) : (
                      <>
                        Download PDF <Download className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Hidden preview for PDF generation */}
          <div className="hidden">
            <div ref={previewRef}>
              <ResumePreview formData={formData} />
            </div>
          </div>

          {/* Sticky bottom bar */}
          <div className=" bottom-4 mt-32">
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-lg">
                        ATS Score:
                        <span className={getScoreColor(calculateATSScore())}>
                          {" "}
                          {calculateATSScore()}%
                        </span>
                      </p>
                      {calculateATSScore() >= 90 ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Excellent
                        </span>
                      ) : calculateATSScore() >= 70 ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Good
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Needs Improvement
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600">
                      Template: {templateId || "Professional Elite"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setShowPreview(true)}
                      className="w-full md:w-auto"
                    >
                      Preview Resume <Eye className="w-4 h-4 ml-2" />
                    </Button>
                    <Button
                      onClick={generatePDF}
                      disabled={isGeneratingPDF}
                      className="bg-blue-600 hover:bg-blue-700 w-full md:w-auto"
                    >
                      {isGeneratingPDF ? (
                        <span>Generating...</span>
                      ) : (
                        <>
                          Download PDF <Download className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;