const settings = {
  isSplash: false, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Yash's Portfolio",
  description: "",
  og: {
    title: "Yash Phalle Portfolio",
    type: "website",
    url: "https://yashphalle.com/",
  },
};

//Home Page
const greeting = {
  title: "Yash Phalle",
  logo_name: "Yash Phalle",
  nickname: "",
  subTitle:
    "🚗 ML Engineer @ Tesla | 🤖 AI + Robotics | 🎓 MS AI @ Northeastern | 🔬 Research: AIMES Lab, DAL & IISc Bangalore",
  // Lines shown under the name on the home page. Classes set the colors.
  headline: [
    {
      role: "ML Engineer",
      org: "Tesla",
      logo: require("./assests/images/tesla.png"),
      roleClass: "machine-vision-text",
      orgClass: "tesla-bold",
    },
    {
      role: "MS AI",
      org: "NEU",
      extra: "AI+Robotics",
      roleClass: "ms-ai-text",
      orgClass: "neu-bold",
      extraClass: "ai-robotics",
    },
    {
      role: "Research",
      org: "AIMES Lab, DAL & IISc Bangalore",
      roleClass: "research-text",
      orgClass: "dal-bold",
    },
  ],
  resumeLink:
    "https://drive.google.com/file/d/1FL_wydnPF2SWCdw2goYAgZ1KKBx8TpcD/view?usp=sharing",
  githubProfile: "https://github.com/yashphalle",
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/yashphalle/",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/yashphalle-3b596b192/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },

  {
    name: "Gmail",
    link: "mailto:yashphallem@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
  {
    name: "Twitter",
    link: "https://twitter.com/phalleyash",
    fontAwesomeIcon: "fa-twitter", // Reference https://fontawesome.com/icons/twitter?style=brands
    backgroundColor: "#1DA1F2", // Reference https://simpleicons.org/?q=twitter
  },
];

const skills = {
  data: [
    {
      // #title sections
      title: "Skills & Research Interests",
      skills: [
        {
          title: "🔍 Areas:",
          content:
            "Computer Vision, Machine Vision, Robotics, Reinforcement Learning, Edge Computing",
        },
        {
          title: "💻 Programming Languages:",
          content: "C++, Python",
        },
        {
          title: "🛠️ Framework and Tools:",
          content:
            "ROS2, ROS, Gazebo, PyTorch, TensorFlow, Halcon, Nvidia CUDA, Docker, CI/CD, Bash, CMake, Git",
        },
        {
          title: "🔧 Hardware Experience:",
          subGroups: [
            {
              label: "Boards",
              items: ["Nvidia Jetson Nano", "Raspberry Pi", "Microcontrollers"],
            },
            {
              label: "Robots",
              items: [
                "Autonomous Industrial Forklift",
                "Quadruped",
                "TurtleBot",
                "AMR",
                "Drone - Pixhawk PX4",
              ],
            },
            {
              label: "Sensors",
              items: [
                "Cameras (Stereo Depth, ToF, High-FPS Machine Vision)",
                "Profilers",
                "GPS",
                "Lidar",
                "Radar",
              ],
            },
          ],
        },
        {
          title: "🌐 Software Development:",
          content: "Web Development (MERN Stack), Gen AI (LLM Agents)",
        },
      ],
      //logo images here
      softwareSkills: [
        {
          skillName: "Python",
          fontAwesomeClassname: "logos-python",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "C++",
          fontAwesomeClassname: "simple-icons:cplusplus",
          style: {
            backgroundColor: "transparent",
            color: "#00599C",
          },
        },
        {
          skillName: "ROS",
          imageSrc: "ros.webp",
        },
      ],
    },
  ],
};

const projects = {
  data: [
    {
      slug: "soccer-highlight-generation",
      title:
        "Automated Highlight Generation using Deep Learning in Soccer Matches",
      description:
        "Accepted at IEEE ICAD 2026. Automated soccer highlight generation using ResNet-3D, ResNet+GRU, and ResNet+LSTM, with a priority-based stitching algorithm to compress 90-minute matches into 5-minute highlights.",
      bulletPoints: [
        "Built an automated soccer highlight generation system using ResNet-3D, ResNet+GRU, and ResNet+LSTM architectures, achieving 91.1% accuracy on the SoccerNet dataset.",
        "Designed a priority-based stitching algorithm to generate coherent 5-minute highlight video from 90-minute matches, ensuring inclusion of critical events (goals, penalties, red cards) while proportionally representing lower-priority events.",
        "Accepted at IEEE ICAD 2026.",
      ],
      tags: [
        "Deep Learning",
        "Computer Vision",
        "Video Analysis",
        "ResNet",
        "PyTorch",
      ],
      thumbnail: require("./assests/images/proj4.png"),
      paperLink:
        "https://drive.google.com/file/d/1zpz0g8muasxeBc9QYFx4YiE5BqM6SjAH/view",
    },
    {
      slug: "autonomous-car-carla",
      title: "AutonomousCar - CARLA",
      description:
        "Modular AV stack built from the ground up in CARLA: perception, behavior planning, path planning, and control layers connected via a SceneState interface.",
      bulletPoints: [
        "Built a modular AV stack from the ground up: perception, behavior planning, path planning, and control layers connected via a SceneState interface.",
        "Validated across seeded simulation scenarios with zero collisions and zero red light violations.",
        "Documented the journey on Medium: https://medium.com/@yashphalle/building-an-autonomous-vehicle-block-by-block-d7128d564094",
      ],
      tags: [
        "Autonomous Driving",
        "CARLA",
        "Python",
        "Perception",
        "Planning",
        "Control",
      ],
      thumbnail: require("./assests/images/Autonomous-car.png"),
      githubLink: "https://github.com/yashphalle/AutonomousCar",
    },
    {
      slug: "xav",
      title: "Explainability in Autonomous Vehicles",
      description:
        "An AI + HCI project studying whether explanations of autonomous vehicle actions improve passenger trust calibration across driving scenarios.",
      bulletPoints: [
        "Research project at the intersection of AI and Human-Computer Interaction (HCI), focused on explainability in autonomous vehicles.",
        "Investigates the core question: do explanations of AV actions improve passenger trust calibration across driving scenarios?",
      ],
      tags: [
        "Explainable AI",
        "Autonomous Vehicles",
        "Human-Computer Interaction",
      ],
      thumbnail: require("./assests/images/xav.jpg"),
      githubLink: "https://github.com/yashphalle/xav",
    },
    {
      slug: "donkey-car-rl",
      title:
        "Deep Reinforcement Learning Algorithms for Autonomous Driving in Simulation",
      description:
        "Comparative analysis of DDPG, TD3, and PPO algorithms in Donkey Car simulator. Enhanced performance through Reward Engineering and image encoder-decoder architecture.",
      bulletPoints: [
        "Conducted a comparative analysis of DDPG, TD3, and PPO reinforcement learning algorithms within the Donkey Car simulator.",
        "Enhanced algorithm performance by Reward Engineering and developing image encoder-decoder architecture for better feature extraction.",
        "PPO outperformed DDPG and TD3, demonstrating superior sample stability, training efficiency, and less sensitivity to hyperparameter tuning.",
      ],
      tags: [
        "Reinforcement Learning",
        "Python",
        "PyTorch",
        "Autonomous Driving",
      ],
      thumbnail: require("./assests/images/donkeycar.png"),
      githubLink: "https://github.com/yashphalle/donkey-car-RL",
    },
    {
      slug: "mapngo",
      title: "MapNGo",
      description:
        "ROS package in C++ for A*, Dijkstra, and RRT path planning algorithms using SLAM-generated occupancy grid maps. Containerized with Docker.",
      bulletPoints: [
        "Developed an ROS package in C++ for A*, Dijkstra, and RRT based path planning algorithms for autonomous navigation using SLAM-generated occupancy grid maps.",
        "Integrated path planning with a path following controller for autonomous mobile robot operation (tested on TurtleBot3).",
        "Containerized the entire ROS system using Docker, enabling simplified deployment process across different environments.",
      ],
      tags: ["ROS", "C++", "Path Planning", "SLAM", "Docker"],
      thumbnail: require("./assests/images/proj2.png"),
      githubLink:
        "https://github.com/yashphalle/MapNGo-Simultaneous-Localization-Mapping-and-Optimized-Path-Planning",
    },
    {
      slug: "lingoros",
      title: "LingoROS",
      description:
        "Open-source ROS package providing natural language control interface connecting LLMs to robots. Optimized for low-latency onboard computation.",
      bulletPoints: [
        "Developed an open-source ROS package in Python providing natural language control interface connecting LLMs to existing robots without modifying existing robot codebases.",
        "Implemented a hybrid system with automatic ROS topic discovery and Ollama/phi3 integration, converting natural language commands into structured JSON for robotic execution.",
        "Optimized LLM inference for low-latency onboard computation, enabling real-time processing of user commands on resource-constrained robotic platform.",
      ],
      tags: ["ROS", "Python", "LLM", "NLP", "Robotics"],
      thumbnail: require("./assests/images/lingo.png"),
      githubLink: "https://github.com/yashphalle/LingoROS",
    },
    {
      slug: "av-odometry-boreas",
      title: "AV Odometry Degradation Comparison in Adverse Weather - Boreas",
      description:
        "Comparison of LiDAR and visual odometry degradation under adverse weather (snow, rain) on the Boreas multi-season AV dataset, evaluated with ATE and RPE against GPS/IMU ground truth.",
      bulletPoints: [
        "Course project for EECE5554 Robotics: Sensing and Navigation (Team 10).",
        "Compared LiDAR and visual odometry algorithm degradation under adverse weather conditions (snow, rain) using the Boreas multi-season autonomous driving dataset.",
        "Evaluated estimated trajectories against accurate GPS/IMU ground truth using Absolute Trajectory Error (ATE) and Relative Pose Error (RPE) metrics.",
      ],
      tags: ["Visual Odometry", "LiDAR", "Autonomous Driving", "SLAM"],
      thumbnail: require("./assests/images/Borease.png"),
      githubLink:
        "https://github.com/yashphalle/AV-Odometry-Degradation-Comparison-in-Adverse-Weather-Boreas",
    },
    {
      slug: "half-cheetah-rl",
      title: "Enhancing Robotic Locomotion in Half Cheetah Using RL",
      description:
        "Compared PPO and DDPG algorithms in OpenAI Half-Cheetah environment - DDPG achieved 5x higher rewards with custom reward functions.",
      bulletPoints: [
        "Implemented and compared PPO (on-policy) and DDPG (off-policy) reinforcement learning algorithms in the OpenAI Half-Cheetah mujoco environment, demonstrating that DDPG achieved 5x higher rewards despite requiring more computational resources.",
        "Developed custom biomechanically-inspired reward functions that significantly improved locomotion efficiency and prevented undesirable behaviors (e.g., inverted movement), leading to greater forward distance traveled during training episodes.",
        "Conducted systematic hyperparameter optimization using Optuna across 40+ trials, experimenting with varying neural network architectures (1-3 hidden layers) to identify optimal configurations for both algorithms.",
      ],
      tags: ["Reinforcement Learning", "MuJoCo", "Python", "Optuna"],
      thumbnail: require("./assests/images/cheetah-rl.png"),
      githubLink: "https://github.com/yashphalle/Half-Cheetah-RL-Project",
    },
    {
      slug: "sentinel-drone",
      title: "Sentinel Drone",
      description:
        "Drone system for city surveillance detecting suspicious objects and geolocating on QGIS maps using ROS and computer vision.",
      bulletPoints: [
        "Developed a drone capable of hovering over the entire city detecting suspicious objects and geolocating in QGIS map to assist police in surveillance tasks.",
        "Implemented Image processing, feature matching, and path planning algorithms in ROS.",
        "Tech Stack: Python, ROS, PyTorch, OpenCV, QGIS",
      ],
      tags: ["ROS", "Python", "Computer Vision", "PyTorch", "OpenCV"],
      thumbnail: require("./assests/images/proj3.jpg"),
      githubLink:
        "https://github.com/yashphalle/2D-Lidar-based-SLAM-and-Autonomous-Path-Planning-for-TurtleBot",
    },
    {
      slug: "uav-landing-detection",
      title: "Safe Landing Spot Detection For UAVs Using Deep Learning",
      description:
        "Real-time system for detecting safe UAV landing spots using deep learning models optimized for edge computing.",
      bulletPoints: [
        "Developed a real-time system for detecting safe landing spots for UAVs using deep learning models such as MobileNetV2, U-Net, SegNet, and DeepLabv3, and conducted a comparative analysis to identify the most efficient model.",
        "Optimized the system for edge computing, reducing model size while maintaining high accuracy.",
        "Achieved a tradeoff with 87% segmentation accuracy and 50% reduction in model size.",
      ],
      tags: ["Deep Learning", "Computer Vision", "UAV", "Edge Computing"],
      thumbnail: require("./assests/images/proj4.png"),
      githubLink: "https://github.com/yashphalle",
    },
  ],
};

const degrees = {
  degrees: [
    {
      title: "Northeastern University",
      subtitle: "Master of Science in Artificial Intelligence | GPA: 3.93/4.00",
      logo_path: "neu-logo.png",
      alt_name: "Northeastern University",
      duration: "Sep 2024 - Jun 2026",
      descriptions: [
        "📍 Boston, MA",
        "⚡ Key Coursework: Algorithms, Foundations of AI, Machine Learning, Reinforcement Learning, Robotics Sensing and Navigation",
      ],
      website_link: "https://www.northeastern.edu/",
    },
    {
      title: "Vishwakarma Institute of Information Technology",
      subtitle: "Bachelor of Technology in Computer Engineering | CGPA: 9.6/10",
      logo_path: "",
      alt_name: "VIIT Pune",
      duration: "Aug 2020 - May 2024",
      descriptions: [
        "📍 Pune, India",
        "⚡ Key Coursework: Artificial Intelligence, Computer Vision, Machine Learning, Deep Learning, Edge AI, Robotics, Data Structures and Algorithms, Software Engineering",
      ],
      website_link: "https://www.viit.ac.in/",
    },
  ],
};

const experience = {
  title: "",
  subtitle: "",
  description: "",
  header_image_path: "",
  sections: [
    {
      work: true,
      title: "Work",

      experiences: [
        {
          title: "Machine Learning Engineer",
          company: "Tesla",
          company_url: "https://www.tesla.com/",
          logo_path: require("./assests/images/tesla.png"),
          duration: "Aug 2026 - Present",
          location: "Fremont, California, United States",
          description: [],
          color: "#CC0000",
        },
        {
          title: "Research Assistant",
          company: "Dependable Autonomy Laboratory, Northeastern University",
          company_url: "https://www.northeastern.edu/",
          logo_path: require("./assests/images/neu-logo.png"),
          duration: "Oct 2024 - Jun 2025",
          location: "Boston, MA",
          description: [
            'Contributed to "Temporal Logic Motion Planning of a UAV-UGV Team in Semantically Unknown Environments" (AIAA Scitech 2026): https://arc.aiaa.org/doi/abs/10.2514/6.2026-0566',
            "Conducted research on Safe Reinforcement Learning in Autonomous Robots/Drones using Visual Language Models (VLMs).",
            "Integrated state-of-the-art reinforcement learning algorithms for robots with ROS (Python, C++) and Gazebo simulations.",
          ],
          color: "#000000",
        },
        {
          title: "Lead Teaching Assistant",
          company:
            "Khoury College of Computer Sciences, Northeastern University",
          company_url: "https://www.khoury.northeastern.edu/",
          logo_path: require("./assests/images/neu-logo.png"),
          duration: "Jan 2026 - Apr 2026",
          location: "Boston, MA",
          description: [
            "Collaborated with Dr. Daniel Feinberg to support students and professionals in CS 5047 - Exploring AI Trends and Tools.",
            "Led and coordinated daily activities of the teaching assistant team, ensuring smooth course operations.",
            "Hosted live office hours, providing real-time support and guidance to students on AI concepts and tools.",
          ],
          color: "#000000",
        },
        {
          title: "Graduate Research and Teaching Assistant",
          company:
            "AIMES Lab, College of Arts, Media and Design (CAMD) at Northeastern University",
          company_url: "https://aimeslab.org/",
          logo_path: require("./assests/images/camd.png"),
          duration: "Dec 2024 - Jun 2026",
          location: "Boston, MA",
          description: [
            "Contributed to the AI-Media Strategies Lab (AIMES Lab), working on AI initiatives in media and AI education.",
            "Course: JRNL 6460 - Artificial Intelligence in Media Industry (AI-MI), Instructor: Prof. John Wihbey.",
            "Created learning resources for prompt engineering, generative AI models, LLM integration, diffusion models, Custom GPT and fine-tuning demonstrating their applications in the media industry.",
            "Designed hands-on AI sandboxing activities to enhance student engagement and applied learning.",
            "Mentored students and media professionals in integrating AI solutions into content creation, newsroom automation, and audience engagement strategies.",
          ],
          color: "#000000",
        },
      ],
    },
    {
      title: "Internships",
      internships: true,
      experiences: [
        {
          title: "Machine Vision Software Development Intern",
          company: "Tesla",
          company_url: "https://www.tesla.com/",
          logo_path: require("./assests/images/tesla.png"),
          duration: "Sep 2025 - Jan 2026",
          location: "Austin, Texas, United States",
          description: [
            "Developed Deep learning and rule-based CV algorithms for anomaly detection, quality inspection, and mechanical retrofit performance validation across production lines, reducing reliance on manual inspection processes.",
            "Designed Halcon based high-speed pattern matching algorithm for industrial robotic PLC systems calibration, achieving sub-millimeter positional accuracy and robust performance across varying lighting and environmental conditions.",
            "Built a high-precision 3D laser profiler test bench for microscopic defect analysis in collaboration with mechanical engineering team, enabling automated detection of surface-level defects.",
            "Integrated CV models with internal production dashboards to run as daily batch jobs, delivering automated defect insights and trigger alerts across production lines.",
            "Built a proof-of-concept 3D ToF-based alignment system for industrial robotic arm to detect and correct mechanical offsets, minimizing scrap risk and production losses on the line.",
          ],
          color: "#CC0000",
        },
        {
          title: "Robotics Intern",
          company: "Warp",
          company_url: "https://www.wearewarp.com/",
          logo_path: require("./assests/images/warp.jpg"),
          duration: "Jun 2025 - Sep 2025",
          location: "Los Angeles, California, United States",
          color: "#6366F1",
          description: [
            "Built an end-to-end digital twin platform integrating a computer vision pipeline for automated inventory tracking and shipment identification to support autonomous robotic forklift operations.",
            "Trained custom models on large-scale warehouse camera feeds using Vision-Language Models (VLMs) for annotation, achieving 96.4% accuracy in shipment detection from overhead cameras.",
            "Optimized multi-camera streaming and processing pipelines, reducing latency by 60–70% for real-time tracking.",
            "Developed a ROS2-based quadruped warehouse assistant to locate shipments, update inventory, and share real-time mapping data with autonomous forklifts through the digital twin platform.",
          ],
        },
        {
          title: "Research Intern",
          company:
            "Computational Intelligence Lab, Indian Institute of Science (IISc)",
          company_url: "https://www.iisc.ac.in/",
          logo_path: require("./assests/images/iisc.png"),
          duration: "Jun 2023 - Dec 2023",
          location: "Bangalore, India",
          description: [
            "Worked on the development of semi-autonomous drone for precision pesticide spraying on tall trees and challenging agricultural environments.",
            "Developed an algorithm to dynamically adjust drone height based on real-time depth estimation from the canopy and terrain below the drone, using Intel RealSense cameras, lidar, radar.",
            "Tested and deployed computer vision algorithms for image segmentation and object detection suitable for edge computation to detect the plants and efficiently align drones with plants for spraying.",
            "Performed extensive simulation of algorithms created using ROS(Python, C++) on Gazebo Simulator.",
          ],
          color: "#000000",
        },
        {
          title: "Artificial Intelligence Intern",
          company: "UMA - Universidad María Auxiliadora",
          company_url: "https://www.uma.edu.pe/",
          logo_path: require("./assests/images/uma.jpeg"),
          duration: "Mar 2024 - May 2024",
          location: "Lima, Peru",
          description: [
            "Worked on the project “Chatbot Queries in the Integrated University Management System at Universidad María Auxiliadora (UMA), Lima” as part of a capstone project collaboration.",
            "Developed Conversational AI agent workflow capable of generating responses using queries from university database.",
            "Implemented intent and entity recognition, enabling the AI agent to deliver context-aware, personalized responses.",
            "Built a student-facing chatbot, providing access to personalized university data (fees, results, library dues, etc.), reducing administrative workload by 40% through automated, real-time responses.",
            "Managed end-to-end project coordination, collaborating with a cross-functional team of six students and UMA staff.",
          ],
          color: "#000000",
        },
      ],
    },
    {
      title: "Leadership",
      leadership: true,
      experiences: [
        {
          title: "Technical Head",
          company: "VIIT Robotics",
          company_url:
            "https://www.linkedin.com/company/viitrobotics/posts/?feedView=all",
          logo_path: require("./assests/images/vrc.jpeg"),
          duration: "Jun 2021 - Nov 2023",
          location: "Pune, Maharashtra, India",
          description: [
            "Led a 30+ member technical team, overseeing robotics software development and competition strategy - including large-scale Robocon robots (50-100 kg payload) with perception and navigation algorithms, fastest line-followers robot, and surveillance drones.",
            "Achieved AIR 21 at ABU Robocon (IIT Delhi), AIR 15 at World Robotics Championship, Final stage selection for E Yantra (IIT Bombay).",
          ],
          color: "#000000",
        },
        {
          title: "Technical Head",
          company: "IoT Forum VIIT",
          company_url:
            "https://www.linkedin.com/company/iotforumviit/posts/?feedView=all",
          logo_path: require("./assests/images/iot.jpeg"),
          duration: "May 2022 - Nov 2023",
          location: "Pune, Maharashtra, India",
          description: [
            "Gave a session on 'Automation of Physics Experiments using Advanced Technologies' to Physics teachers from all over Maharashtra under the guidance of Dr.Rohini Panajkar.",
            "Conducted tech workshop 'Exploring the world of IoT' for students in domains of IoT, Robotics, AI, and ML with the participation of over 200 students.",
          ],
          color: "#000000",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description: "",
  avatar_image_path: "",
};

const publicationsHeader = {
  title: "Publications",
  description: "",
  avatar_image_path: "",
};

const publications = {
  data: [
    {
      id: "blood-supply-chains",
      name:
        "Optimizing Blood Supply Chains: AI-Enabled Smart Blood Management Solutions",
      description: "",
      url: "",
      createdAt: "",
    },
  ],
};

// Blogs Section
const blogSection = {
  title: "Blogs",
  subtitle: "My thoughts and experiences in AI, Robotics, and Technology",
  comingSoonMessage:
    "More blogs cooking... Currently teaching robots to write for me! 🤖✍️",
  blogs: [
    {
      url:
        "https://news.northeastern.edu/2025/11/18/autonomous-forklift-warehousing/",
      image: require("./assests/images/warp.jpg"),
      title: "Featured in Northeastern Global News",
      description:
        "My summer internship work on autonomous forklifts and warehouse robotics got featured in Northeastern Global News.",
    },
    {
      url:
        "https://medium.com/@yashphalle/building-an-autonomous-vehicle-block-by-block-d7128d564094",
      image: require("./assests/images/donkeycar.png"),
      title: "Building an Autonomous Vehicle: Block by Block!",
      description:
        "A hands-on journey building a complete autonomous vehicle software stack from the ground up using CARLA - covering perception, motion control, path planning, and full system integration.",
    },
  ],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Get In Touch",
    profile_image_path: "profile-pic (5).png",
    description:
      "I'm always open to discussing AI, Robotics, Computer Vision, or any exciting opportunities. Feel free to reach out!",
  },
  blogSection: {
    title: "Blogs",
    subtitle:
      "I write about my experiences in AI, Robotics, and building autonomous systems.",
    link: "https://medium.com/@yashphalle",
  },
  addressSection: {
    title: "Location",
    subtitle: "San Francisco Bay Area, California, USA",
    location_map_link: "https://maps.google.com/?q=San+Francisco+Bay+Area",
  },
  phoneSection: {
    title: "Email",
    subtitle: "yashphallem@gmail.com",
  },
};

// Events & Activities (ethereal carousel)
const events = {
  title: "Events & Activities",
  subtitle: "Hackathons, competitions, and technical events",
  items: [
    {
      title: "YC Hackathon - PerceptAI",
      description: "Built PerceptAI - Brand Intelligence Platform",
      image: require("./assests/images/events/YC.jpg"),
      link: "https://yc-hack-woad.vercel.app/",
    },
    {
      title: "Winner - International Datathon by CDS, IISc",
      description: "AI-generated content detection",
      image: require("./assests/images/events/iisc-win.jpg"),
      link: null,
    },
    {
      title: "Top 15 - Yale University Hackathon",
      description: "Memora : Solving dementia among lonely seniors!",
      image: require("./assests/images/events/yale.jpeg"),
      link: null,
    },
    {
      title: "Best Product Design - Harvard University",
      description: "InsureMe Inclusive Insurance, Smarter Investments",
      image: require("./assests/images/events/harvard.jpeg"),
      link: null,
    },
    {
      title: "Top 15 - Eyantra Competition, IIT Bombay",
      description: "Sentinel Drone",
      image: require("./assests/images/eyantra.jpeg"),
      link: null,
    },
    {
      title: "Robotics Summit & Expo, Boston",
      description: "volunteered in conference",
      image: require("./assests/images/events/summit.jpg"),
      link: null,
    },
  ],
};

// Featured News (news ticker banner)
const featuredNews = {
  items: [
    {
      title: "Joined Tesla as a Machine Learning Engineer",
      url: "https://www.linkedin.com/in/yashphalle-3b596b192/",
    },
    {
      title: "Summer Internship got Featured in Northeastern Global News",
      url:
        "https://news.northeastern.edu/2025/11/18/autonomous-forklift-warehousing/",
    },
    {
      title: "Research Study got accepted in AIAA Scitech",
      url: "https://arc.aiaa.org/doi/abs/10.2514/6.2026-0566",
    },
    {
      title: "Started project blog series on Medium",
      url:
        "https://medium.com/@yashphalle/building-an-autonomous-vehicle-block-by-block-d7128d564094",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "Supervised Machine Learning: Regression and Classification",
      subtitle: "",
      logo_path: "",
      alt_name: "Supervised Machine Learning",
      color_code: "#2E4A7D",
      certificate_link: "",
    },
    {
      title: "ROS for Beginners: Basics, Motion, and OpenCV",
      subtitle: "",
      logo_path: "",
      alt_name: "ROS for Beginners",
      color_code: "#22314E",
      certificate_link: "",
    },
    {
      title: "Arduino Programming",
      subtitle: "",
      logo_path: "",
      alt_name: "Arduino Programming",
      color_code: "#00878F",
      certificate_link: "",
    },
    {
      title: "Hackathon Participation",
      subtitle: "",
      logo_path: "",
      alt_name: "Hackathon Participation",
      color_code: "#5B2C83",
      certificate_link: "",
    },
  ],
};

// Contact Info (for contact container)
const contactInfo = {
  title: "Contact Me",
  subtitle: "Let's connect and discuss opportunities in AI & Robotics",
  number: "",
  email_address: "yashphallem@gmail.com",
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  projects,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  blogSection,
  contactPageData,
  contactInfo,
  events,
  featuredNews,
};
