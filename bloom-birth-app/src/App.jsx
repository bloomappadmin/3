import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Baby,
  CalendarDays,
  CheckCircle2,
  Download,
  FileText,
  Heart,
  HelpCircle,
  Leaf,
  Sparkles,
  Users
} from "lucide-react";
import { Card, CardContent } from "./components/ui/card.jsx";
import { Button } from "./components/ui/button.jsx";

const sections = [
  { id: "decisionQuiz", title: "Decision Quiz", icon: Sparkles, questions: [
    { key: "controlPreference", label: "During labor, what matters most to you?", type: "select", options: ["I want the most natural experience possible", "I want flexibility depending on how labor feels", "I want the most pain relief available", "I am not sure yet"] },
    { key: "medicalComfort", label: "How comfortable are you with medical interventions if they are recommended?", type: "select", options: ["I prefer to avoid interventions unless necessary", "I am open to interventions if explained clearly", "I trust the medical team to guide decisions", "I need more education before deciding"] },
    { key: "anxietyLevel", label: "What would help you feel calmer during birth?", type: "multi", options: ["Clear explanations", "Partner or doula support", "Quiet environment", "Pain relief options", "Knowing backup plans", "Having fewer people in the room"] },
    { key: "unexpectedChanges", label: "If labor does not go as planned, what would help most?", type: "select", options: ["I want options explained before decisions", "I want my support person included", "I want the safest choice made quickly", "I am unsure"] }
  ]},
  { id: "basics", title: "Basic Information", icon: Baby, questions: [
    { key: "motherName", label: "Mother's name", type: "text", placeholder: "Full name" },
    { key: "dueDate", label: "Due date", type: "date" },
    { key: "birthLocation", label: "Planned birth location", type: "select", options: ["Hospital", "Birth center", "Home birth", "Undecided"] },
    { key: "supportPerson", label: "Primary support person", type: "text", placeholder: "Partner, family member, doula, etc." }
  ]},
  { id: "labor", title: "Labor Preferences", icon: Heart, questions: [
    { key: "environment", label: "Preferred labor environment", type: "multi", options: ["Dim lights", "Quiet room", "Music", "Minimal interruptions", "Freedom to move", "Birthing ball"] },
    { key: "painManagement", label: "Pain management preferences", type: "multi", options: ["Epidural", "IV pain medication", "Breathing techniques", "Water/shower", "Massage", "No preference"] },
    { key: "monitoring", label: "Fetal monitoring preference", type: "select", options: ["Intermittent monitoring if safe", "Continuous monitoring if needed", "No preference"] }
  ]},
  { id: "delivery", title: "Delivery Preferences", icon: CheckCircle2, questions: [
    { key: "deliveryPosition", label: "Preferred delivery positions", type: "multi", options: ["Back/semi-reclined", "Side-lying", "Squatting", "Hands and knees", "Whatever is safest"] },
    { key: "cord", label: "Umbilical cord preference", type: "select", options: ["Delayed cord clamping if safe", "Partner cuts cord", "Provider cuts cord", "No preference"] },
    { key: "skinToSkin", label: "Skin-to-skin preference", type: "select", options: ["Immediate skin-to-skin if safe", "After newborn checks", "No preference"] }
  ]},
  { id: "baby", title: "Newborn Care", icon: Users, questions: [
    { key: "feeding", label: "Feeding preference", type: "select", options: ["Breastfeeding", "Formula feeding", "Combination feeding", "Undecided"] },
    { key: "newbornProcedures", label: "Newborn procedure preferences", type: "multi", options: ["Vitamin K", "Eye ointment", "Hepatitis B vaccine", "Bath delayed", "Rooming-in"] },
    { key: "visitors", label: "Visitor preference", type: "select", options: ["No visitors at first", "Immediate family only", "Open to visitors", "Undecided"] }
  ]}
];

const newbornChoices = [
  { title: "Skin-to-skin contact", benefit: "May help bonding, temperature regulation, emotional comfort, and early breastfeeding when medically safe.", control: "Parents can usually request immediate skin-to-skin after delivery when safe.", color: "from-rose-100 to-pink-100" },
  { title: "Delayed cord clamping", benefit: "May increase iron stores and blood volume for newborns when medically appropriate.", control: "Parents can discuss delayed cord clamping preferences before labor begins.", color: "from-emerald-100 to-teal-100" },
  { title: "Golden hour bonding", benefit: "Keeping the first hour calm and uninterrupted may support bonding and feeding.", control: "Parents can ask for minimal interruptions during the first hour after birth.", color: "from-fuchsia-100 to-rose-100" },
  { title: "Delayed newborn bath", benefit: "May help protect newborn skin and body temperature after delivery.", control: "Parents can ask the care team about delaying the first bath.", color: "from-teal-100 to-emerald-100" }
];

const womensHealthResources = [
  { title: "What does a doula do?", description: "Doulas provide emotional, physical, and informational support before, during, and after labor." },
  { title: "Benefits of skin-to-skin contact", description: "Skin-to-skin contact may support bonding, breastfeeding, temperature regulation, and emotional comfort when medically safe." },
  { title: "Natural comfort techniques", description: "Breathing exercises, warm showers, movement, massage, dim lighting, and birthing balls may help create a calmer labor experience." },
  { title: "Understanding epidurals", description: "An epidural can provide strong pain relief during labor. Patients can ask providers about timing, mobility, and potential side effects." },
  { title: "Birth center vs hospital", description: "Birth centers may offer a lower-intervention environment for low-risk pregnancies, while hospitals provide expanded emergency resources." }
];

const education = {
  controlPreference: "This helps the app understand whether the user wants natural-first, flexible, or medication-supported guidance.",
  medicalComfort: "This does not decide care. It helps create better questions for the provider.",
  unexpectedChanges: "Birth plans should include backup preferences because labor can change quickly.",
  painManagement: "Pain management choices can include medication and non-medication options. Your provider can help explain what is safe for your situation.",
  monitoring: "Fetal monitoring checks the baby's heart rate during labor. Some situations may require continuous monitoring.",
  cord: "Delayed cord clamping means waiting briefly before cutting the cord, when medically safe.",
  skinToSkin: "Skin-to-skin contact may help with bonding, temperature regulation, and early feeding when safe.",
  feeding: "Feeding plans can change after delivery. The goal is to support a safe and realistic plan for parent and baby."
};

export const getDecisionGuidance = (answers = {}) => {
  const guidance = [];
  const providerQuestions = [];
  const suggestedPreferences = [];
  if (answers.controlPreference === "I want the most natural experience possible") {
    guidance.push("You may prefer a low-intervention plan when medically safe.");
    suggestedPreferences.push("Ask about movement during labor, intermittent monitoring, breathing techniques, water or shower options, and delayed interventions when safe.");
    providerQuestions.push("Under what conditions would you recommend induction, continuous monitoring, or a C-section?");
  }
  if (answers.controlPreference === "I want flexibility depending on how labor feels") {
    guidance.push("A flexible plan may fit best because it keeps options open while still documenting preferences.");
    suggestedPreferences.push("List first-choice preferences, but also include backup choices for pain relief, monitoring, and delivery position.");
    providerQuestions.push("Can I change my pain management plan during labor if I need to?");
  }
  if (answers.controlPreference === "I want the most pain relief available") {
    guidance.push("You may want to discuss medication-supported pain management early with your provider.");
    suggestedPreferences.push("Ask about epidural timing, IV medication options, and what may limit certain pain relief choices.");
    providerQuestions.push("When is the best time to request an epidural, and are there situations where it may not be available?");
  }
  if (answers.medicalComfort === "I prefer to avoid interventions unless necessary") {
    guidance.push("Your plan should clearly say that you want interventions explained before they happen unless there is an emergency.");
    suggestedPreferences.push("Add a preference for informed consent, clear explanations, and time to ask questions when safe.");
    providerQuestions.push("Which interventions are routine at this facility, and which ones are only used when medically needed?");
  }
  if (answers.medicalComfort === "I am open to interventions if explained clearly") {
    guidance.push("You may benefit from a shared decision-making birth plan.");
    suggestedPreferences.push("Add wording that asks staff to explain the reason, benefit, risk, and alternatives before interventions when possible.");
    providerQuestions.push("Can staff explain benefits, risks, and alternatives before non-emergency procedures?");
  }
  if (answers.medicalComfort === "I need more education before deciding") {
    guidance.push("Education cards may help before choosing preferences.");
    suggestedPreferences.push("Keep uncertain areas marked as 'discuss with provider' instead of forcing a choice.");
    providerQuestions.push("Can you walk me through common labor interventions and when each one is used?");
  }
  const anxiety = answers.anxietyLevel || [];
  if (anxiety.includes("Clear explanations")) suggestedPreferences.push("Request plain-language explanations before major decisions when time allows.");
  if (anxiety.includes("Partner or doula support")) suggestedPreferences.push("Name the support person and ask that they be included in updates and decisions when possible.");
  if (anxiety.includes("Quiet environment")) suggestedPreferences.push("Request dim lights, low voices, and limited interruptions when medically safe.");
  if (anxiety.includes("Knowing backup plans")) providerQuestions.push("What are the most common reasons a birth plan changes during labor at this facility?");
  if (anxiety.includes("Having fewer people in the room")) suggestedPreferences.push("Request limited room traffic and explain who is allowed in the room.");
  if (answers.unexpectedChanges === "I want options explained before decisions") guidance.push("Your backup plan should prioritize explanation and consent before non-emergency changes.");
  if (answers.unexpectedChanges === "I want my support person included") guidance.push("Your plan should clearly identify who should be involved if decisions need to be made quickly.");
  if (answers.unexpectedChanges === "I want the safest choice made quickly") guidance.push("Your plan can state that safety should come first in emergencies while still respecting preferences when possible.");
  if (guidance.length === 0) guidance.push("Answer the decision quiz to receive personalized birth plan guidance.");
  if (providerQuestions.length === 0) providerQuestions.push("What parts of my birth plan should I review with my provider before delivery?");
  if (suggestedPreferences.length === 0) suggestedPreferences.push("Start by choosing what helps the user feel safe, informed, and supported during labor.");
  return { guidance, providerQuestions, suggestedPreferences };
};

export const formatValue = (value) => {
  if (!value || value.length === 0) return "No preference listed";
  if (Array.isArray(value)) return value.join(", ");
  return value;
};

export const getDaysUntilDue = (dueDate) => {
  if (!dueDate) return null;
  const today = new Date();
  const due = new Date(`${dueDate}T00:00:00`);
  const diff = due.getTime() - today.getTime();
  return Math.max(Math.ceil(diff / (1000 * 60 * 60 * 24)), 0);
};

export default function BirthPlanApp() {
  const [answers, setAnswers] = useState({});
  const [activeSection, setActiveSection] = useState("decisionQuiz");
  const [showQuizResults, setShowQuizResults] = useState(false);
  const currentSection = sections.find((section) => section.id === activeSection) || sections[0];
  const decisionGuidance = useMemo(() => getDecisionGuidance(answers), [answers]);
  const daysUntilDue = useMemo(() => getDaysUntilDue(answers.dueDate), [answers.dueDate]);

  const completion = useMemo(() => {
    const total = sections.flatMap((section) => section.questions).length;
    const answered = sections.flatMap((section) => section.questions).filter((question) => {
      const value = answers[question.key];
      return Array.isArray(value) ? value.length > 0 : Boolean(value);
    }).length;
    return Math.round((answered / total) * 100);
  }, [answers]);

  const birthPlanText = useMemo(() => {
    const plan = sections.filter((section) => section.id !== "decisionQuiz").map((section) => ({
      title: section.title,
      items: section.questions.map((question) => ({ label: question.label, value: formatValue(answers[question.key]) }))
    }));
    if (answers.aiSuggestions?.length > 0) {
      plan.push({ title: "Guided Preferences From Decision Quiz", items: answers.aiSuggestions.map((suggestion, index) => ({ label: `Suggested preference ${index + 1}`, value: suggestion })) });
    }
    return plan;
  }, [answers]);

  const updateAnswer = (key, value) => setAnswers((previous) => ({ ...previous, [key]: value }));
  const toggleMulti = (key, option) => {
    const current = answers[key] || [];
    updateAnswer(key, current.includes(option) ? current.filter((item) => item !== option) : [...current, option]);
  };
  const applySuggestion = (suggestion) => {
    const current = answers.aiSuggestions || [];
    if (!current.includes(suggestion)) updateAnswer("aiSuggestions", [...current, suggestion]);
  };

  const quizAnsweredCount = sections[0].questions.filter((question) => {
    const value = answers[question.key];
    return Array.isArray(value) ? value.length > 0 : Boolean(value);
  }).length;
  const quizComplete = quizAnsweredCount === sections[0].questions.length;

  const renderQuestion = (question) => {
    const value = answers[question.key] || "";
    return (
      <div key={question.key} className="space-y-3 rounded-[1.5rem] border border-pink-200 bg-white/80 p-5 shadow-xl backdrop-blur-sm">
        <div className="flex items-start justify-between gap-4">
          <label className="text-sm font-semibold text-rose-800">{question.label}</label>
          {education[question.key] && <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Helpful info</span>}
        </div>
        {education[question.key] && <p className="rounded-2xl bg-pink-100/80 p-3 text-sm leading-relaxed text-rose-600">{education[question.key]}</p>}
        {question.type === "text" && <input className="w-full rounded-2xl border border-pink-300 bg-white px-4 py-3 text-sm outline-none focus:border-rose-400" placeholder={question.placeholder} value={value} onChange={(event) => updateAnswer(question.key, event.target.value)} />}
        {question.type === "date" && <input className="w-full rounded-2xl border border-pink-300 bg-white px-4 py-3 text-sm outline-none focus:border-rose-400" type="date" value={value} onChange={(event) => updateAnswer(question.key, event.target.value)} />}
        {question.type === "select" && (
          <select className="w-full rounded-2xl border border-pink-300 bg-white px-4 py-3 text-sm outline-none focus:border-rose-400" value={value} onChange={(event) => updateAnswer(question.key, event.target.value)}>
            <option value="">Select one</option>
            {question.options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        )}
        {question.type === "multi" && (
          <div className="grid gap-2 sm:grid-cols-2">
            {question.options.map((option) => {
              const selected = (answers[question.key] || []).includes(option);
              return <button key={option} type="button" onClick={() => toggleMulti(question.key, option)} className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${selected ? "border-rose-400 bg-rose-100 text-rose-800 shadow-md" : "border-pink-200 bg-white text-rose-700 hover:bg-pink-100"}`}>{option}</button>;
            })}
          </div>
        )}
      </div>
    );
  };

  const renderQuizResults = () => (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 rounded-[2rem] bg-gradient-to-br from-white via-pink-50 to-emerald-50 p-6 shadow-2xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase tracking-wide text-emerald-700"><Sparkles className="h-4 w-4" /> Your quiz results</div>
          <h2 className="mt-4 text-3xl font-black text-rose-950">Here is your personalized birth planning direction.</h2>
          <p className="mt-2 text-sm leading-relaxed text-rose-600">These results are educational only and are meant to help guide a conversation with a provider, doula, or birth team.</p>
        </div>
        <button type="button" onClick={() => setShowQuizResults(false)} className="rounded-full bg-white px-4 py-2 text-xs font-bold text-rose-600 shadow-md hover:bg-pink-100">Edit answers</button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {[['Planning style', answers.controlPreference], ['Medical comfort', answers.medicalComfort], ['Backup plan style', answers.unexpectedChanges]].map(([label, value]) => (
          <div key={label} className="rounded-3xl bg-white p-5 shadow-lg"><p className="text-xs font-bold uppercase tracking-wide text-emerald-600">{label}</p><p className="mt-2 text-sm font-semibold text-rose-800">{value || "Not answered yet"}</p></div>
        ))}
      </div>
      <ResultList title="Recommended direction" items={decisionGuidance.guidance} />
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wide text-rose-400">Suggested preferences to add</h3>
        {decisionGuidance.suggestedPreferences.map((item) => {
          const alreadyAdded = (answers.aiSuggestions || []).includes(item);
          return <div key={item} className="rounded-3xl border border-pink-100 bg-white p-4 shadow-md"><p className="text-sm leading-relaxed text-rose-700">{item}</p><button type="button" onClick={() => applySuggestion(item)} disabled={alreadyAdded} className={`mt-4 rounded-full px-4 py-2 text-xs font-bold shadow-md ${alreadyAdded ? "bg-emerald-100 text-emerald-700" : "bg-rose-600 text-white hover:bg-rose-700"}`}>{alreadyAdded ? "Added to plan" : "Add to birth plan"}</button></div>;
        })}
      </div>
      <div className="space-y-3"><h3 className="text-sm font-bold uppercase tracking-wide text-rose-400">Questions to ask your provider</h3>{decisionGuidance.providerQuestions.map((item) => <div key={item} className="rounded-3xl bg-emerald-50 p-4 shadow-md"><p className="text-sm leading-relaxed text-emerald-800">{item}</p></div>)}</div>
      <div className="flex flex-wrap gap-3"><button type="button" onClick={() => { setActiveSection("basics"); setShowQuizResults(false); }} className="rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-5 py-3 text-sm font-bold text-white shadow-lg hover:opacity-90">Continue building plan</button><button type="button" onClick={() => setShowQuizResults(false)} className="rounded-full bg-white px-5 py-3 text-sm font-bold text-rose-600 shadow-lg hover:bg-pink-100">Update quiz answers</button></div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-emerald-50 to-fuchsia-100 p-4 text-rose-950 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <Header completion={completion} daysUntilDue={daysUntilDue} />
        <main className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-6">
            <NewbornChoices />
            <JourneyIntro />
            <div className="flex gap-3 overflow-x-auto pb-2">
              {sections.map((section) => { const Icon = section.icon; const active = activeSection === section.id; return <button key={section.id} type="button" onClick={() => { setActiveSection(section.id); setShowQuizResults(false); }} className={`flex min-w-[220px] items-center gap-3 rounded-3xl px-5 py-4 text-left shadow-2xl transition ${active ? "bg-rose-600 text-white" : "bg-white/80 text-rose-700 hover:bg-pink-100"}`}><Icon className="h-5 w-5" /><span className="font-semibold">{section.title}</span></button>; })}
            </div>
            <div className="rounded-[2rem] bg-white/80 p-6 shadow-2xl backdrop-blur-sm">
              <div className="mb-5 flex items-center justify-between gap-4"><div><h2 className="text-2xl font-bold text-rose-950">{currentSection.title}</h2><p className="mt-1 text-sm text-rose-500">A guided experience personalized to comfort and preferences.</p></div><div className="rounded-2xl bg-pink-100 px-4 py-3 shadow-xl"><p className="text-xs font-semibold uppercase tracking-wide text-rose-400">Completion</p><p className="text-2xl font-bold text-rose-600">{completion}%</p></div></div>
              {activeSection === "decisionQuiz" && showQuizResults ? renderQuizResults() : <><div className="space-y-6">{currentSection.questions.map(renderQuestion)}</div>{activeSection === "decisionQuiz" && <div className="mt-6 rounded-[1.5rem] bg-gradient-to-r from-emerald-100 to-pink-100 p-5 shadow-xl"><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm font-bold text-rose-900">Quiz progress: {quizAnsweredCount} of {sections[0].questions.length} answered</p><p className="mt-1 text-sm text-rose-600">Finish the quiz to see personalized guidance, suggested preferences, and provider questions.</p></div><button type="button" onClick={() => setShowQuizResults(true)} disabled={!quizComplete} className={`rounded-full px-6 py-3 text-sm font-bold shadow-lg transition ${quizComplete ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:opacity-90" : "cursor-not-allowed bg-white/70 text-rose-300"}`}>See My Results</button></div></div>}</>}
            </div>
          </section>
          <Sidebar decisionGuidance={decisionGuidance} birthPlanText={birthPlanText} applySuggestion={applySuggestion} />
        </main>
      </div>
    </div>
  );
}

function Header({ completion, daysUntilDue }) {
  return <header className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-center"><motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4"><div className="inline-flex items-center gap-4 rounded-full bg-white/80 px-5 py-3 text-sm font-medium text-rose-700 shadow-2xl backdrop-blur-sm"><div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-rose-300 via-pink-300 to-emerald-200 shadow-lg"><div className="absolute inset-1 rounded-full border border-white/60" /><Baby className="h-6 w-6 text-rose-700" /></div><div><p className="text-2xl font-black tracking-tight text-rose-950">Bloom</p><p className="-mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Birth & Wellness</p></div></div><h1 className="text-3xl font-bold tracking-tight text-pink-950 md:text-5xl">Empowering calmer, more confident birth journeys.</h1><p className="max-w-2xl text-base leading-relaxed text-rose-600 md:text-lg">Feel confident, supported, and informed while building a birth plan tailored to comfort, values, and preferences.</p></motion.div><div className="grid gap-4">{daysUntilDue !== null && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-emerald-300 via-teal-200 to-rose-200 p-6 shadow-2xl"><div className="flex items-center justify-between gap-4"><div className="space-y-2"><div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-emerald-700 backdrop-blur-sm"><CalendarDays className="h-4 w-4" /> Pregnancy Journey Tracker</div><h2 className="text-4xl font-black tracking-tight text-emerald-950">{daysUntilDue} days left</h2><p className="max-w-sm text-sm leading-relaxed text-emerald-900">Every pregnancy journey is unique. Bloom helps guide and support the user leading up to their due date.</p></div><div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/60 shadow-xl backdrop-blur-sm"><Baby className="h-12 w-12 text-emerald-700" /></div></div></motion.div>}<div className="grid grid-cols-3 gap-3 overflow-hidden rounded-3xl bg-white/70 p-3 shadow-2xl backdrop-blur-sm"><img src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=1200&auto=format&fit=crop" alt="Newborn baby sleeping" className="h-32 w-full rounded-2xl object-cover" /><img src="https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=1200&auto=format&fit=crop" alt="Mother holding newborn" className="h-32 w-full rounded-2xl object-cover" /><img src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop" alt="Peaceful newborn" className="h-32 w-full rounded-2xl object-cover" /></div><Card className="rounded-[2rem] border-0 bg-white/80 shadow-2xl backdrop-blur-sm"><CardContent className="space-y-4 p-5"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-rose-700">Plan completion</span><span className="text-2xl font-bold text-rose-600">{completion}%</span></div><div className="h-3 rounded-full bg-pink-200"><div className="h-3 rounded-full bg-rose-500 transition-all" style={{ width: `${completion}%` }} /></div><p className="text-sm text-rose-500">This is not medical advice. Final decisions should be reviewed with a licensed provider.</p></CardContent></Card></div></header>;
}

function NewbornChoices() { return <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-white via-pink-50 to-emerald-50 p-6 shadow-2xl"><div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"><div className="max-w-2xl"><div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase tracking-wide text-emerald-700"><Baby className="h-4 w-4" /> Parent controlled newborn choices</div><h2 className="mt-4 text-3xl font-black leading-tight text-rose-950">Small decisions after birth can create a calmer and more connected newborn experience.</h2><p className="mt-3 text-base leading-relaxed text-rose-600">Bloom highlights evidence-informed newborn choices that parents commonly discuss with providers before delivery.</p></div><div className="rounded-3xl bg-white/80 p-5 shadow-xl backdrop-blur-sm"><p className="text-xs font-bold uppercase tracking-wide text-emerald-600">Bloom insight</p><p className="mt-2 max-w-xs text-sm leading-relaxed text-rose-700">Many parents do not realize how many immediate postpartum preferences can often be discussed and planned ahead of time.</p></div></div><div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{newbornChoices.map((choice) => <motion.div key={choice.title} whileHover={{ y: -4 }} className={`rounded-[1.75rem] bg-gradient-to-br ${choice.color} p-5 shadow-xl`}><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70 shadow-md"><Heart className="h-5 w-5 text-rose-700" /></div><h3 className="mt-4 text-lg font-bold text-rose-950">{choice.title}</h3><p className="mt-3 text-sm leading-relaxed text-rose-700">{choice.benefit}</p><div className="mt-4 rounded-2xl bg-white/70 p-3 shadow-sm backdrop-blur-sm"><p className="text-xs font-bold uppercase tracking-wide text-emerald-700">Parent choice</p><p className="mt-1 text-sm text-rose-700">{choice.control}</p></div></motion.div>)}</div></div>; }

function JourneyIntro() { return <div className="rounded-[2rem] bg-gradient-to-br from-rose-200 via-pink-100 to-emerald-100 p-8 shadow-2xl"><div className="max-w-xl space-y-5"><div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-rose-700 shadow-lg">Guided birth journey</div><h2 className="text-4xl font-bold leading-tight text-rose-950">Designed to help mothers feel informed, calm, and supported.</h2><p className="text-lg leading-relaxed text-rose-700">Instead of overwhelming checklists, Bloom guides users through thoughtful conversations, educational insights, and personalized recommendations.</p><div className="grid gap-4 sm:grid-cols-3">{[[Leaf, 'Comfort-first planning'], [Heart, 'Doula & wellness education'], [Sparkles, 'AI-guided decision support']].map(([Icon, text]) => <div key={text} className="rounded-3xl bg-white/70 p-4 shadow-xl backdrop-blur-sm"><div className="mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100"><Icon className="h-5 w-5 text-emerald-700" /></div><p className="text-sm font-semibold text-rose-700">{text}</p></div>)}</div></div></div>; }

function ResultList({ title, items }) { return <div className="space-y-3"><h3 className="text-sm font-bold uppercase tracking-wide text-rose-400">{title}</h3>{items.map((item) => <div key={item} className="rounded-3xl border border-pink-100 bg-white p-4 shadow-md"><p className="text-sm leading-relaxed text-rose-700">{item}</p></div>)}</div>; }

function Sidebar({ decisionGuidance, birthPlanText, applySuggestion }) { return <aside className="sticky top-6 space-y-6"><Card className="rounded-[2rem] border-0 bg-white/80 shadow-xl backdrop-blur-sm"><CardContent className="space-y-4 p-6"><div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100"><Heart className="h-5 w-5 text-emerald-700" /></div><div><h2 className="text-xl font-bold text-rose-950">Women's Health & Birth Education</h2><p className="text-sm text-rose-400">Resources for informed planning</p></div></div><div className="max-h-[320px] space-y-3 overflow-auto pr-1">{womensHealthResources.map((resource) => <div key={resource.title} className="rounded-2xl border border-pink-100 bg-pink-50/80 p-4 shadow-md"><h3 className="text-sm font-bold text-rose-800">{resource.title}</h3><p className="mt-2 text-sm leading-relaxed text-rose-600">{resource.description}</p></div>)}</div><div className="rounded-2xl bg-gradient-to-r from-emerald-100 to-pink-200 p-4 shadow-md"><h3 className="text-sm font-bold text-rose-900">Helpful topics to explore</h3><div className="mt-3 flex flex-wrap gap-2">{["Doulas", "Skin-to-skin", "Natural labor", "Water birth", "Epidurals", "Postpartum recovery", "Breastfeeding", "Birth centers"].map((tag) => <span key={tag} className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-rose-700 shadow-sm">{tag}</span>)}</div></div></CardContent></Card><Card className="overflow-hidden rounded-[2rem] border-0 bg-white/80 shadow-xl backdrop-blur-xl"><CardContent className="space-y-6 p-6"><div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 shadow-lg"><Sparkles className="h-5 w-5 text-white" /></div><div><h2 className="text-xl font-bold text-rose-950">AI Birth Guidance</h2><p className="text-sm text-rose-400">Personalized educational insights</p></div></div><div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-4 text-sm text-amber-800 shadow-sm"><div className="flex gap-2"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /><p>This feature suggests conversation points only. It does not replace medical advice.</p></div></div><div className="space-y-3"><h3 className="flex items-center gap-2 text-sm font-bold text-rose-800"><HelpCircle className="h-4 w-4" /> What this means</h3>{decisionGuidance.guidance.map((item) => <p key={item} className="rounded-xl bg-pink-100 p-3 text-sm text-rose-600">{item}</p>)}</div><div className="space-y-4"><div className="flex items-center justify-between gap-3"><h3 className="text-sm font-bold uppercase tracking-wide text-rose-400">Suggested preferences</h3><span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-600">AI Assisted</span></div>{decisionGuidance.suggestedPreferences.map((item) => <div key={item} className="rounded-3xl border border-pink-100 bg-gradient-to-br from-white to-pink-50 p-4 text-sm shadow-lg transition hover:-translate-y-1 hover:shadow-xl"><p className="text-rose-600">{item}</p><button type="button" onClick={() => applySuggestion(item)} className="mt-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-2 text-xs font-semibold text-white shadow-lg hover:opacity-90">Add to plan <ArrowRight className="h-3 w-3" /></button></div>)}</div><div className="space-y-3"><h3 className="text-sm font-bold text-rose-800">Questions to ask provider</h3>{decisionGuidance.providerQuestions.map((item) => <p key={item} className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{item}</p>)}</div></CardContent></Card><Card className="overflow-hidden rounded-[2rem] border-0 bg-gradient-to-br from-white to-pink-50 shadow-xl"><CardContent className="space-y-5 p-6"><div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-fuchsia-500 shadow-lg"><FileText className="h-5 w-5 text-white" /></div><div><h2 className="text-xl font-bold text-rose-950">Your Birth Plan</h2><p className="text-sm text-rose-400">Live personalized summary</p></div></div><div className="max-h-[420px] space-y-6 overflow-auto rounded-[1.5rem] bg-white/70 p-4 backdrop-blur-sm">{birthPlanText.map((section) => <div key={section.title} className="space-y-2"><h3 className="font-bold text-rose-950">{section.title}</h3>{section.items.map((item) => <div key={`${item.label}-${item.value}`} className="rounded-2xl border border-pink-100 bg-white p-4 text-sm shadow-md"><p className="font-semibold text-rose-700">{item.label}</p><p className="mt-1 text-rose-600">{item.value}</p></div>)}</div>)}</div><Button className="w-full rounded-xl bg-rose-600 py-6 text-base text-white hover:bg-rose-700"><Download className="mr-2 inline h-4 w-4" /> Export PDF Coming Next</Button></CardContent></Card></aside>; }
