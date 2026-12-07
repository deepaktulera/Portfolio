import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getPortfolio } from "../services/portfolioService";

const emptyPortfolio = {
  personalInfo: {
    fullName: "Deepak Singh",
    shortLogo: "DS",
    title: "Full Stack Developer",
    subtitle: "Aspiring Full Stack Developer | MERN Stack Developer",
    email: "deepakstulera003@gmail.com",
    github: "https://github.com/deepaktulera",
    linkedin: "https://www.linkedin.com/in/deepak-singh-a063832b3/",
    location: "Delhi, India",
    status: "",
    availabilityBadge: "MCA Student • Open to Entry-Level Full Stack Roles",
    educationBadge: "BCA Graduate (2025) & Pursuing MCA (MJU)",
    resumePath: "/Deepak_Singh_Resume.pdf",
    resumeFileName: "Deepak_Singh_Full_Stack_Developer_Resume.pdf",
    heroIntro: "",
    aboutParagraphs: [],
    targetRoles: [],
  },
  skillCategories: [],
  experiences: [],
  educationList: [],
  certifications: [],
};

const PortfolioContext = createContext({
  portfolio: emptyPortfolio,
  loading: true,
  error: "",
  refreshPortfolio: async () => {},
});

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(emptyPortfolio);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshPortfolio = useCallback(async () => {
    try {
      setError("");
      const res = await getPortfolio();
      if (res?.data?.data) {
        setPortfolio({
          ...emptyPortfolio,
          ...res.data.data,
          personalInfo: {
            ...emptyPortfolio.personalInfo,
            ...(res.data.data.personalInfo || {}),
          },
        });
      }
    } catch (err) {
      console.error("Failed to fetch portfolio from MongoDB API:", err);
      setError(
        "Unable to connect to the backend API. Make sure the Express server and MongoDB are running."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  return (
    <PortfolioContext.Provider
      value={{ portfolio, loading, error, refreshPortfolio }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
