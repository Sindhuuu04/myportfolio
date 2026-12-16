import {
  FaJava, FaPython, FaReact, FaHtml5, FaBootstrap, FaGitAlt, FaGithub, FaFigma, FaDatabase,
  FaRobot, FaBrain, FaKey, FaPlug, FaProjectDiagram, FaExchangeAlt, FaLinkedinIn, FaFileAlt,
  FaEnvelope, FaArrowRight, FaJs, FaCss3Alt, FaChartBar, FaChartPie,
} from 'react-icons/fa'
import * as Si from 'react-icons/si'

// Brand icons come from Simple Icons. If one is missing in your installed
// version, the fallback after || is used, so the app never crashes.
const MAP = {
  Java: FaJava,
  Python: FaPython,
  SQL: FaDatabase,
  'Spring Boot': Si.SiSpringboot || FaPlug,
  'REST APIs': FaPlug,
  Microservices: FaProjectDiagram,
  OAuth: FaKey,
  'IBM MQ': FaExchangeAlt,
  GCP: Si.SiGooglecloud || FaDatabase,
  'AI agents': FaRobot,
  'LLM agents': FaRobot,
  'LLM assistant': FaRobot,
  Orchestration: FaProjectDiagram,
  TensorFlow: Si.SiTensorflow || FaBrain,
  CNN: FaBrain,
  GAN: FaBrain,
  React: FaReact,
  'HTML/CSS': FaHtml5,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  JavaScript: FaJs,
  Tailwind: Si.SiTailwindcss || FaCss3Alt,
  Bootstrap: FaBootstrap,
  Pandas: Si.SiPandas || FaChartBar,
  NumPy: Si.SiNumpy || FaChartBar,
  Plotly: Si.SiPlotly || FaChartPie,
  'Power BI': FaChartBar,
  Tableau: FaChartPie,
  Git: FaGitAlt,
  GitHub: FaGithub,
  Postman: Si.SiPostman || FaPlug,
  Figma: FaFigma,
  Hibernate: Si.SiHibernate || FaDatabase,
  'React.js': FaReact,
  'Java Programming': FaJava,
  'Python Programming': FaPython,
  TypeScript: Si.SiTypescript || FaJs,
  JDBC: FaDatabase,
  JWT: FaKey,
  GitLab: Si.SiGitlab || FaGitAlt,
  'OAuth 2.0': FaKey,
  'Google Cloud Platform (GCP)': Si.SiGooglecloud || FaDatabase,
  'Tailwind CSS': Si.SiTailwindcss || FaCss3Alt,
  'Generative AI': FaRobot,
  MCP: FaPlug,
  RAG: FaBrain,
}

export const LINK_ICONS = { GitHub: FaGithub, LinkedIn: FaLinkedinIn, Resume: FaFileAlt }
export { FaEnvelope, FaArrowRight }

export function Ico({ name }) {
  const I = MAP[name]
  return I ? <I className="ico" aria-hidden="true" /> : null
}