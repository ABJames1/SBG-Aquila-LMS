export const curriculum: Record<
  string,
  {
    code: string;
    topics: string[];
    lead: string;
    coLead: string;
    mentor: string;
    summary: string;
    notice: string;
    guide: string;
    activities: string[];
  }
> = {
  cloud: {
    code: "CC-001",
    topics: [
      "Cloud fundamentals and AWS Regions",
      "Shared responsibility and pricing",
      "Identity and access management",
      "Amazon S3 and static websites",
      "Virtual networks and EC2 instances",
      "Load balancing and architecture design",
    ],
    lead: "Mika Reyes",
    coLead: "Luis Cruz",
    mentor: "Sam Flores",
    summary:
      "Build a secure AWS environment, from identity and networking to compute and load balancing.",
    notice:
      "The EC2 workshop is available in Module 8. Bring a diagram of your VPC.",
    guide:
      "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html",
    activities: [
      "Compare the costs of owning a server and renting compute capacity.",
      "Sketch a deployment that uses two Availability Zones in one Region.",
      "Identify who patches the guest OS and who maintains the physical server for EC2.",
      "Estimate a monthly workload using the AWS Pricing Calculator.",
      "Write a least-privilege policy for reading one S3 prefix.",
      "Plan a static website deployment using S3 and CloudFront.",
      "Draw public and private subnets and label each route table.",
      "Plan an EC2 deployment. Document the AMI, instance type, subnet, security group and cleanup steps. Include a diagram with your project.",
      "Design a target group with two instances. Explain how a failed health check affects routing.",
      "Present your architecture diagram, cost estimate and resource cleanup checklist.",
    ],
  },
  web: {
    code: "WD-001",
    topics: [
      "Semantic HTML",
      "Responsive layouts with CSS",
      "Form validation with JavaScript",
      "Reusable React components",
      "Building and publishing a portfolio",
    ],
    lead: "Paolo Lim",
    coLead: "Ana Garcia",
    mentor: "Jules Ramos",
    summary:
      "Create responsive pages with semantic HTML, CSS, JavaScript and reusable React components.",
    notice: "Prepare your landing page for the interactive form workshop.",
    guide: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
    activities: [
      "Build a semantic page with a header, main landmark and footer.",
      "Test your landing page at three viewport widths and record any overflow.",
      "Create a form with labeled fields. Validate input on submit and display an accessible confirmation.",
      "Split your form into reusable input and error components.",
      "Present your portfolio with a keyboard-accessible navigation bar.",
    ],
  },
  ai: {
    code: "ML-001",
    topics: [
      "Preparing data and handling missing values",
      "Splitting training and test data",
      "Training a classifier",
      "Measuring precision and recall",
    ],
    lead: "Dani Tan",
    coLead: "Kai Lopez",
    mentor: "Bea Santos",
    summary:
      "Prepare a dataset, train a classifier and interpret predictions with evaluation metrics.",
    notice: "Bring your confusion matrix to the model evaluation workshop.",
    guide: "https://scikit-learn.org/stable/getting_started.html",
    activities: [
      "Inspect missing values and split the data before preprocessing.",
      "Train a decision tree and compare it with a majority-class baseline.",
      "Calculate precision and recall from a confusion matrix. Explain the cost of false positives.",
    ],
  },
};
