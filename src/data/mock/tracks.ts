export type Submission = {
  name: string;
  date: string;
  status: "Under Review" | "Approved" | "Needs Revision" | "Submitted";
  grade?: number;
  remarks?: string;
};
export type Track = {
  id: string;
  name: string;
  modules: { title: string; required: boolean; completed: boolean }[];
  description: string;
  submissions: Submission[];
  deadlines: { name: string; days: number }[];
};
function modules(names: string[], count: number) {
  return names.map((title, i) => ({
    title,
    required: true,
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
    ),
    description:
      "Learn how to launch, configure, and manage virtual servers in AWS.",
    submissions: [
      { name: "VPC Network Setup", date: "Dec 12", status: "Under Review" },
      {
        name: "S3 Static Website",
        date: "Dec 08",
        status: "Approved",
        grade: 95,
        remarks:
          "Clear deployment steps. Include screenshots of your bucket policy next time.",
      },
      {
        name: "IAM Access Policies",
        date: "Dec 03",
        status: "Approved",
        grade: 89,
        remarks:
          "Good use of groups. Narrow the resource scope in your read policy.",
      },
    ],
    deadlines: [
      { name: "EC2 Instance Deployment", days: 3 },
      { name: "Load Balancer Lab", days: 7 },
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
    ),
    description: "Use events and functions to make your web pages interactive.",
    submissions: [
      {
        name: "Responsive landing page",
        date: "Dec 11",
        status: "Needs Revision",
        remarks: "Please fix the header overflow at tablet widths.",
      },
    ],
    deadlines: [{ name: "Interactive form", days: 5 }],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    modules: modules(
      ["Preparing data", "Training a classifier", "Evaluating predictions"],
      3,
    ),
    description:
      "You completed all required modules. Revisit any lesson in the roadmap.",
    submissions: [
      {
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
