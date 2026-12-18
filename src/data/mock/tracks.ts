export type Submission = {
  module: number;
  name: string;
  date: string;
  status: "Under Review" | "Approved" | "Needs Revision" | "Submitted";
  grade?: number;
  remarks?: string;
};
export type CompletionRule = "manual" | "submission" | "approval";
export type Track = {
  id: string;
  name: string;
  modules: {
    title: string;
    rule?: CompletionRule;
    required: boolean;
    completed: boolean;
  }[];
  description: string;
  submissions: Submission[];
  deadlines: { module: number; name: string; days: number }[];
};
function modules(
  names: string[],
  count: number,
  rules: Record<number, CompletionRule>,
) {
  return names.map((title, i) => ({
    title,
    required: true,
    rule: rules[i + 1] ?? "manual",
    completed: i < count,
  }));
}
export const tracks: Track[] = [
  {
    id: "cloud",
    name: "Cloud Computing",
    modules: modules(
      [
        "Cloud fundamentals",
        "AWS global infrastructure",
        "Shared responsibility",
        "AWS billing",
        "Identity and access",
        "Amazon S3",
        "Virtual private clouds",
        "Introduction to Amazon EC2",
        "Elastic Load Balancing",
        "Final project",
      ],
      7,
      {
        5: "approval",
        6: "approval",
        7: "submission",
        8: "approval",
        9: "submission",
        10: "approval",
      },
    ),
    description:
      "Learn how to launch, configure, and manage virtual servers in AWS.",
    submissions: [
      {
        module: 7,
        name: "VPC Network Setup",
        date: "Dec 12",
        status: "Under Review",
      },
      {
        module: 6,
        name: "S3 Static Website",
        date: "Dec 08",
        status: "Approved",
        grade: 95,
        remarks:
          "Clear deployment steps. Include screenshots of your bucket policy next time.",
      },
      {
        module: 5,
        name: "IAM Access Policies",
        date: "Dec 03",
        status: "Approved",
        grade: 89,
        remarks:
          "Good use of groups. Narrow the resource scope in your read policy.",
      },
    ],
    deadlines: [
      { module: 8, name: "EC2 Instance Deployment", days: 3 },
      { module: 9, name: "Load Balancer Lab", days: 7 },
    ],
  },
  {
    id: "web",
    name: "Web Development",
    modules: modules(
      [
        "HTML essentials",
        "Responsive CSS",
        "JavaScript basics",
        "React components",
        "Portfolio project",
      ],
      2,
      { 2: "submission", 3: "approval", 5: "approval" },
    ),
    description: "Use events and functions to make your web pages interactive.",
    submissions: [
      {
        module: 2,
        name: "Responsive landing page",
        date: "Dec 11",
        status: "Needs Revision",
        remarks: "Please fix the header overflow at tablet widths.",
      },
    ],
    deadlines: [{ module: 3, name: "Interactive form", days: 5 }],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    modules: modules(
      ["Preparing data", "Training a classifier", "Evaluating predictions"],
      3,
      { 3: "approval" },
    ),
    description:
      "You completed all required modules. Revisit any lesson in the roadmap.",
    submissions: [
      {
        module: 3,
        name: "Model evaluation",
        date: "Nov 28",
        status: "Approved",
        grade: 96,
        remarks: "Excellent explanation of false positives.",
      },
    ],
    deadlines: [],
  },
];
export const announcement =
  "Introduction to Amazon EC2 workshop materials are now available.";
