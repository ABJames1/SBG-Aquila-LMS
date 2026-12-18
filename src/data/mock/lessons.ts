type Resource = { title: string; url: string; provider: string };
export const resources: Record<string, Resource[]> = {
  cloud: [
    {
      title: "AWS Cloud Practitioner Essentials",
      url: "https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7",
      provider: "AWS Skill Builder",
    },
    {
      title: "AWS Regions and Availability Zones",
      url: "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html",
      provider: "AWS Documentation",
    },
    {
      title: "Shared Responsibility Model",
      url: "https://aws.amazon.com/compliance/shared-responsibility-model/",
      provider: "AWS",
    },
    {
      title: "AWS Pricing Calculator",
      url: "https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html",
      provider: "AWS Documentation",
    },
    {
      title: "Security best practices in IAM",
      url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html",
      provider: "AWS Documentation",
    },
    {
      title: "Hosting a static website using Amazon S3",
      url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html",
      provider: "AWS Documentation",
    },
    {
      title: "What is Amazon VPC?",
      url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
      provider: "AWS Documentation",
    },
    {
      title: "Get started with Amazon EC2",
      url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html",
      provider: "AWS Documentation",
    },
    {
      title: "Application Load Balancers",
      url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html",
      provider: "AWS Documentation",
    },
    {
      title: "AWS Well-Architected Framework",
      url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html",
      provider: "AWS Documentation",
    },
  ],
  web: [
    {
      title: "Structuring content with HTML",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content",
      provider: "MDN Web Docs",
    },
    {
      title: "Responsive web design",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
      provider: "MDN Web Docs",
    },
    {
      title: "Dynamic scripting with JavaScript",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting",
      provider: "MDN Web Docs",
    },
    {
      title: "Your First Component",
      url: "https://react.dev/learn/your-first-component",
      provider: "React",
    },
    {
      title: "Deploy without Git with AWS Amplify",
      url: "https://docs.aws.amazon.com/amplify/latest/userguide/manual-deploys.html",
      provider: "AWS Documentation",
    },
  ],
  ai: [
    {
      title: "Amazon SageMaker AI – Getting Started",
      url: "https://skillbuilder.aws/learn/R9R8GZ9TJ1/amazon-sagemaker-ai-getting-started/HDQAT92WP2",
      provider: "AWS Skill Builder",
    },
    {
      title: "XGBoost with Amazon SageMaker AI",
      url: "https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html",
      provider: "AWS Documentation",
    },
    {
      title: "Binary classification metrics",
      url: "https://docs.aws.amazon.com/machine-learning/latest/dg/binary-classification.html",
      provider: "AWS Documentation",
    },
  ],
};
