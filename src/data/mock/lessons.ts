type Lesson = {
  objective: string;
  heading: string;
  text: string;
  document?: string;
  example?: [string, string];
  files?: [string, string][];
  video?: string;
  reference?: string;
};
export const lessons: Record<string, Lesson[]> = {
  cloud: [
    {
      objective:
        "Compare rented compute capacity with a fixed server purchase.",
      heading: "Plan for peaks",
      text: "A registration site may need extra servers for just two days. Renting lets you add capacity during enrollment and release it afterward. Compare the total hours in use, storage and data transfer before choosing a model.",
    },
    {
      objective: "Place a workload across two independent locations.",
      heading: "Regions and Availability Zones",
      text: "A Region is a geographic area. Within a Region, Availability Zones have separate infrastructure. Place a replica in a second zone so one local outage does not take down every copy. Decide how your application will redirect requests.",
    },
    {
      objective: "Assign operating system and hardware responsibilities.",
      heading: "Who patches what?",
      text: "AWS maintains the physical infrastructure. On EC2 you manage the guest operating system and applications, including their security updates. A managed service can shift some of this work to AWS. Check the service boundary before assigning tasks.",
    },
    {
      objective:
        "Estimate monthly usage and identify costs that continue after shutdown.",
      heading: "Count hours and retained storage",
      text: "Two instances running six hours per day for twenty days consume 240 instance hours. Multiply by the regional hourly rate. Add provisioned storage and network charges separately because their billing periods may differ.",
      document: "billing.pdf",
      files: [["Cost exercise", "billing.pdf"]],
      reference: "https://calculator.aws/",
    },
    {
      objective: "Limit a permission to a single operation and resource.",
      heading: "Define the smallest useful grant",
      text: "A reader of published lesson files needs permission to fetch objects. Restrict the action to GetObject and the resource to the published prefix. Listing a bucket is a separate permission.",
    },
    {
      objective:
        "Explain how a visitor retrieves an object through a distribution.",
      heading: "Separate delivery from storage",
      text: "Use an S3 bucket as a private origin for CloudFront. With origin access control and a scoped bucket policy, CloudFront can read the objects while visitors use the distribution URL. Test the default root object and a missing path.",
    },
    {
      objective: "Trace the route from a subnet to its gateway.",
      heading: "Read the route table",
      text: "A subnet is public when its route table has a route to an internet gateway. An instance also needs a public address and appropriate network rules for direct IPv4 internet access. A private subnet can use a NAT gateway for outbound IPv4 connections.",
    },
    {
      objective:
        "Choose an image, instance type and network for a virtual server.",
      heading: "What is an EC2 instance?",
      text: "Amazon Elastic Compute Cloud (EC2) lets you rent a virtual server. A machine image supplies the operating system and starting files. The instance type sets the available CPU and memory. The subnet determines where the instance runs inside your network.",
      example: [
        "AWS CLI · List running instances",
        'aws ec2 describe-instances --filters "Name=instance-state-name,Values=running" --query "Reservations[].Instances[].InstanceId"',
      ],
      reference:
        "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html",
      files: [
        ["Planning worksheet", "ec2-guide.pdf"],
        ["Workshop slides", "ec2-slides.pdf"],
      ],
      video: "ec2.mp4",
    },
    {
      objective: "Explain how a load balancer chooses a healthy target.",
      heading: "Follow a request",
      text: "A listener accepts traffic and a rule routes it to a target group. Health checks probe each registered target. With healthy targets available, the load balancer skips unhealthy ones. Test your check path and expected response before sending traffic.",
    },
    {
      objective: "Defend a deployment plan and account for its running costs.",
      heading: "Prepare a design review",
      text: "Trace one request from the client to the application. Label the trust boundary, estimate traffic and storage costs, then list resources in the order you would remove them. Include what happens when an instance fails.",
    },
  ],
  web: [
    {
      objective: "Organize content with semantic HTML landmarks.",
      heading: "Make the page navigable",
      text: "Use one main landmark for the central content. Give each navigation region a distinct accessible name and arrange headings in a logical order.",
      example: ["HTML", "<main><h1>Workshop schedule</h1></main>"],
    },
    {
      objective: "Adapt a grid to the available width.",
      heading: "Let content set the breakpoint",
      text: "Use a flexible grid with a minimum readable card width. Test long words and keyboard focus at narrow sizes. Avoid fixed widths on form controls.",
      example: [
        "CSS",
        ".cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); }",
      ],
    },
    {
      objective: "Handle a form submission with JavaScript.",
      heading: "Respond to the submit event",
      text: "Listen on the form so the Enter key and the submit button follow the same path. Use native required fields, then write a confirmation to a status element after validation. This example previews a response locally.",
      example: [
        "JavaScript",
        'const form = document.querySelector("form");\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  document.querySelector("[role=status]").textContent = "Form checked.";\n});',
      ],
    },
    {
      objective: "Pass labels and field identifiers through component props.",
      heading: "Build one reusable field",
      text: "Keep shared form state in the parent. Pass each field a unique identifier so its label focuses the correct input. Test two fields together to catch duplicate identifiers.",
      example: [
        "JSX",
        "function Field({ id, label }) {\n  return <label htmlFor={id}>{label}<input id={id} /></label>;\n}",
      ],
    },
    {
      objective: "Present a portfolio that works without a mouse.",
      heading: "Test the full journey",
      text: "Start at the address bar and press Tab to move through every action. Check that focus stays visible, links describe their destinations and the order follows the content.",
    },
  ],
  ai: [
    {
      objective: "Separate training examples from evaluation data.",
      heading: "Prevent information leakage",
      text: "Split your dataset before fitting transformations. Calculate missing-value replacements on the training split only. Apply those same numbers to both splits so the test examples cannot influence training.",
    },
    {
      objective: "Compare a decision tree with a simple baseline.",
      heading: "Choose a baseline first",
      text: "If 80 out of 100 examples belong to one class, a classifier that always predicts it already scores 80% accuracy. Compare the tree on the same held-out examples and inspect errors in the smaller class.",
    },
    {
      objective: "Calculate precision and recall from a confusion matrix.",
      heading: "Interpret different mistakes",
      text: "Suppose a model finds eight true positives, two false positives and four false negatives. Precision measures the fraction of positive predictions that were right. Recall measures the fraction of actual positives recovered.",
      example: ["Python", "precision = 8 / (8 + 2)\nrecall = 8 / (8 + 4)"],
    },
  ],
};
