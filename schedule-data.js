/* RAM&A 2026 — schedule data. This is the ONLY file to edit when the programme is finalised.

   1) KEYNOTES: set each slot to a speaker id from keynoteSpeakers, e.g.  "22-1": "sanjeev-singh"
      (slot "22-1" = Tue 22 Dec, Keynote 1). Name, affiliation, talk title and photo come from keynoteSpeakers.
      A speaker's talk title can be edited in keynoteSpeakers[...].talk (also add .abstract if wanted).

   2) ROOMS: rooms: { "ms1": "Room 101, Block 8", ... }

   3) TALKS: talks["ms1"]["22-pm"] = [ { time: "14:00–14:20", speaker: "Dr. A. Name", affil: "University", title: "Talk title", invited: true }, ... ]
      One entry per talk, in order. Block ids: 22-pm, 22-on, 23-am, 23-pm, 23-on, 24-am, 24-pm
      (on = online block, am/pm = offline). Symposium ids: ms1 … ms11 (same order as the Symposiums page).
      Anything left empty shows "to be announced". */
window.RAMA_DATA = {
 "symposia": [
  {
   "id": "ms1",
   "no": 1,
   "title": "Advanced Numerical and Data-Driven Methods for Differential Equations",
   "conveners": [
    "Dr. Sachin Sharma"
   ]
  },
  {
   "id": "ms2",
   "no": 2,
   "title": "Algebra, Number theory and Analysis",
   "conveners": [
    "Dr. Rishabh Agnihotri",
    "Dr. Naveen Gupta"
   ]
  },
  {
   "id": "ms3",
   "no": 3,
   "title": "Modeling dynamics and AI-driven approach in Epidemiology, Eco-Epidemiology, and Ecology",
   "conveners": [
    "Dr. Rajanish Kumar Rai"
   ]
  },
  {
   "id": "ms4",
   "no": 4,
   "title": "Probabilistic Modeling, Analytics, and Intelligent Systems",
   "conveners": [
    "Dr. Anupam",
    "Dr. Shruti"
   ]
  },
  {
   "id": "ms5",
   "no": 5,
   "title": "Shock Waves, Vibrations and Numerical Methods: Mathematical and Engineering Perspectives",
   "conveners": [
    "Dr. Deepika Singh",
    "Dr. Rashmi Rani"
   ]
  },
  {
   "id": "ms6",
   "no": 6,
   "title": "Frontiers in Operator Theory and Functional Analysis",
   "conveners": [
    "Dr. Bhawna Gupta",
    "Dr. Shivam Kumar Singh"
   ]
  },
  {
   "id": "ms7",
   "no": 7,
   "title": "Information Security and Emerging Technologies: Mathematical Models, Cryptography, and AI-Driven Defence",
   "conveners": [
    "Dr. Ankur Gupta",
    "Dr. Rashmi Chaudhry"
   ]
  },
  {
   "id": "ms8",
   "no": 8,
   "title": "Universal Flows: Accelerating Cosmological and Multiphase CFD with Artificial Intelligence",
   "conveners": [
    "Dr. Sumit Malik",
    "Dr. Shaily Tyagi"
   ]
  },
  {
   "id": "ms9",
   "no": 9,
   "title": "Optimization theory and its applications in science & engineering",
   "conveners": [
    "Dr. Bharti Sharma",
    "Dr. Arvind Kumar",
    "Dr. Manisha Malik"
   ]
  },
  {
   "id": "ms10",
   "no": 10,
   "title": "Fractional Dynamics, Special Functions, and Advanced Computational Methods in Mathematical Modeling",
   "conveners": [
    "Dr. Shubham Jaiswal",
    "Dr. Shyamsunder"
   ]
  },
  {
   "id": "ms11",
   "no": 11,
   "title": "Multiscale Nonlinear Dynamics: Fractional, Fractal, and Magnetic Models in Computational Mathematics",
   "conveners": [
    "Dr. Madhukant Sharma",
    "Dr. Sharad Dwivedi",
   "Dr. Saurabh Kumar Katiyar"
   ]
  }
 ],
 "blocks": {
  "22-pm": {
   "day": "22",
   "date": "Tue 22 Dec",
   "start": "14:00",
   "end": "16:00",
   "n": 6,
   "mode": "offline"
  },
  "22-on": {
   "day": "22",
   "date": "Tue 22 Dec",
   "start": "16:15",
   "end": "18:15",
   "n": 6,
   "mode": "online"
  },
  "23-am": {
   "day": "23",
   "date": "Wed 23 Dec",
   "start": "09:30",
   "end": "11:15",
   "n": 5,
   "mode": "offline"
  },
  "23-pm": {
   "day": "23",
   "date": "Wed 23 Dec",
   "start": "14:00",
   "end": "16:00",
   "n": 6,
   "mode": "offline"
  },
  "23-on": {
   "day": "23",
   "date": "Wed 23 Dec",
   "start": "16:15",
   "end": "18:15",
   "n": 6,
   "mode": "online"
  },
  "24-am": {
   "day": "24",
   "date": "Thu 24 Dec",
   "start": "09:30",
   "end": "11:15",
   "n": 5,
   "mode": "offline"
  },
  "24-pm": {
   "day": "24",
   "date": "Thu 24 Dec",
   "start": "14:00",
   "end": "15:30",
   "n": 5,
   "mode": "offline"
  }
 },
 "keynoteSlots": {
  "22-1": null,
  "22-2": null,
  "22-3": null,
  "23-1": null,
  "23-2": null,
  "23-3": null,
  "24-1": null,
  "24-2": null,
  "24-3": null
 },
 "keynoteTimes": {
  "1": [
   "11:30",
   "12:10"
  ],
  "2": [
   "12:10",
   "12:50"
  ],
  "3": [
   "12:50",
   "13:30"
  ]
 },
 "keynoteSpeakers": {
  "zhilin-li": {
   "name": "Prof. Zhilin Li",
   "affil": "North Carolina State University",
   "talk": "Numerical analysis",
   "photo": "zhilin-li.jpg",
   "url": "https://zhilin.math.ncsu.edu"
  },
  "naim-latif-braha": {
   "name": "Prof. Naim Latif Braha",
   "affil": "University of Prishtina, Kosovo",
   "talk": "Approximate Theory, Polynomial Operators and Applications",
   "photo": "naim-latif-braha.jpg",
   "url": "https://www.researchgate.net/profile/Naim-Braha-2"
  },
  "ana-maria-acu": {
   "name": "Prof. Ana Maria Acu",
   "affil": "Lucian Blaga University of Sibiu, Romania",
   "talk": "Approximation Theory",
   "photo": "ana-maria-acu.jpg",
   "url": "https://scholar.google.com/citations?user=Q3ssLvUAAAAJ&amp;hl=ro"
  },
  "sandeep-kumar-shukla": {
   "name": "Prof. Sandeep Kumar Shukla",
   "affil": "Director, IIIT Hyderabad",
   "talk": "Cyber Security, Embedded Systems",
   "photo": "sandeep-kumar-shukla.jpg",
   "url": "https://www.iiit.ac.in/faculty/sandeep-kumar-shukla/"
  },
  "sanjeev-kumar-msdu": {
   "name": "Prof. Sanjeev Kumar",
   "affil": "Vice Chancellor, MSD University, Azamgarh",
   "talk": "Mathematical Modeling and Fuzzy Modeling",
   "photo": "sanjeev-kumar-msdu.jpg",
   "url": "https://msdu.ac.in/administration/vice-chancellor"
  },
  "ram-jiwari": {
   "name": "Prof. Ram Jiwari",
   "affil": "IIT Roorkee",
   "talk": "Numerical Analysis and Wavelet Analysis",
   "photo": "ram-jiwari.jpg",
   "url": "https://iitr.ac.in/Departments/Mathematics%20Department/People/Faculty/100664.html"
  },
  "sanjeev-malik": {
   "name": "Prof. Sanjeev Kumar",
   "affil": "IIT Roorkee",
   "talk": "Machine Learning",
   "photo": "sanjeev-malik.jpg",
   "url": "https://www.iitr.ac.in/~MA/Malikfma"
  },
  "rajesh-pandey": {
   "name": "Prof. Rajesh Pandey",
   "affil": "IIT BHU",
   "talk": "Numerical Analysis and Fractional PDEs",
   "photo": "rajesh-pandey.jpg",
   "url": "https://iitbhu.ac.in/dept/mat/people/rkpandeymat"
  },
  "dharmraja": {
   "name": "Prof. S. Dharmraja",
   "affil": "IIT Delhi",
   "talk": "Stochastic Modeling, Statistical Data Analysis",
   "photo": "dharmraja.jpg",
   "url": "https://web.iitd.ac.in/~dharmar/"
  },
  "mahesh-c-joshi": {
   "name": "Prof. Mahesh C. Joshi",
   "affil": "Kumaun University, DSB Campus, Nainital, Uttarakhand",
   "talk": "Geometry and Topology",
   "photo": "mahesh-c-joshi.jpg",
   "url": "https://www.kunainital.ac.in/faculties/faculty-of-science/mathematics-department"
  },
  "cp-singh": {
   "name": "Prof. C. P. Singh",
   "affil": "Delhi Technological University",
   "talk": "General Relativity and Cosmology",
   "photo": "cp-singh.jpg",
   "url": "https://dtu.ac.in/modules/faculty_profile_new/faculty_index.php?uname=cpsingh"
  },
  "sanjeev-singh": {
   "name": "Dr. Sanjeev Singh",
   "affil": "IIT Indore",
   "talk": "Special Functions",
   "photo": "sanjeev-singh.jpg",
   "url": "https://people.iiti.ac.in/~snjvsngh/"
  },
  "nk-tomar": {
   "name": "Dr. N. K. Tomar",
   "affil": "IIT Patna",
   "talk": "Mathematical Control Theory",
   "photo": "nk-tomar.jpg",
   "url": "https://scholar.google.co.in/citations?user=WHEUGkYAAAAJ&amp;hl=en"
  },
  "prashant-srivastava": {
   "name": "Dr. Prashant Srivastava",
   "affil": "IIT Patna",
   "talk": "Mathematical Modeling in Biological systems and Nonlinear Dynamics",
   "photo": "prashant-srivastava.jpg",
   "url": "https://www.iitp.ac.in/~pksri/"
  }
 }
};
window.RAMA_DATA.rooms = {"ms1": "Room 002/8A", "ms2": "Room 003/8A", "ms3": "Room 102/8A", "ms4": "Room 103/8A", "ms5": "Room 110/8A", "ms6": "Room 206/8A", "ms7": "Room 215/5", "ms8": "Room 216/5", "ms9": "Room 217/5", "ms10": "Room 221/5", "ms11": "Room 222/5"};
window.RAMA_DATA.talks = {
 "ms1": {
  "22-pm": [
   {
    "time": "14:00–14:20",
    "speaker": "Dr. AKMAL RAZA",
    "invited": true
   },
   {
    "time": "14:20–14:40",
    "speaker": "Dr. Madhuri Majumder",
    "invited": true
   },
   {
    "time": "14:40–14:50",
    "speaker": "Dinesh Yadav",
    "title": "Generalized T-RNN: A Numerically Grounded Approach for Efficient and Flexible Text Classification"
   },
   {
    "time": "14:50–15:00",
    "speaker": "Drishti makhija",
    "title": "Numerical Study of Singularly Perturbed Convection-Diffusion and Reaction-Diffusion Problems Using Layer-Adapted Meshes"
   },
   {
    "time": "15:00–15:10",
    "speaker": "Harpreet Kaur",
    "title": "An improved cubic B-spline differential quadrature method for the numerical solution of the Newell–Whitehead–Segel equation"
   },
   {
    "time": "15:10–15:20",
    "speaker": "Tooba Noor",
    "title": "A New Algorithm Based on Fractal Spline for Solving Lane Emden Equations"
   }
  ],
  "22-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Asish Saini",
    "title": "Parameter-Uniform Convergence of a Higher Order Compact Hybrid scheme for Coupled Singularly Perturbed Reaction-Diffusion Systems"
   },
   {
    "time": "16:25–16:35",
    "speaker": "BHUWNESH NAGAR",
    "title": "Stability Analysis with Dual Solution of Graphene-TiO₂-H₂O Hybrid Nanofluid Flow passing through Strectching/Shrinking Surface into Porous Medium"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Karuppasamy M",
    "title": "Uniform Semigroup Bounds for Finite-Difference Approximations of Convection–Diffusion Operators"
   },
   {
    "time": "16:45–16:55",
    "speaker": "Lina Agrawal",
    "title": "Results on Generalized Degenerate Laplace- type Integral Transform"
   },
   {
    "time": "16:55–17:05",
    "speaker": "Mohamed Hassan Abdullahi",
    "title": "Decomposition of Fourth-Order Discrete-Time Linear Time-Varying Systems into First- and Third-Order Subsystems"
   },
   {
    "time": "17:05–17:15",
    "speaker": "Ruby",
    "title": "High-Order Spectral Approximation of Non-Smooth Fractional Volterra-Fredholm Integro-Differential Equations"
   }
  ],
  "23-am": [
   {
    "time": "09:30–09:50",
    "speaker": "Dr. Vishakha Jadaun",
    "invited": true
   },
   {
    "time": "09:50–10:10",
    "speaker": "Dr. Aditi Singh",
    "invited": true
   },
   {
    "time": "10:10–10:20",
    "speaker": "Khushboo Rajput",
    "title": "A Numerical Framework for time fractional Black–Scholes Equation Based on Crank–Nicolson and Differential Quadrature Methods"
   }
  ],
  "23-pm": [
   {
    "time": "14:00–14:20",
    "speaker": "Dr. Pappu Kumar",
    "invited": true
   },
   {
    "time": "14:20–14:40",
    "speaker": "Dr. JAY KISHORE SAHANI",
    "invited": true
   }
  ],
  "23-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Sonam Kumari Dhewa",
    "title": "Effects of Variable Viscosity and Thermal Conductivity on Heat Transfer and Thermal Radiation in MHD Hybrid Nanofluid Flow with Diverse Particle Shapes"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Sushila Asuram Suthar",
    "title": "Computational Techniques for Singularly Perturbed Differential Equations with Turning Point and Discontinuous Source Term:A Systematic Survey(2019-2026)"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Manish Gokani",
    "title": "Efficient Numerical Treatment of Coupled Singular Lane-Emden Systems via Chebyshev Collocation"
   }
  ]
 },
 "ms2": {
  "22-pm": [
   {
    "time": "14:00–14:10",
    "speaker": "Sumit Nagpal",
    "title": "Introduction to Geometric Function Theory"
   },
   {
    "time": "14:10–14:20",
    "speaker": "Ankit Gupta",
    "title": "Graded Urysohn Separation for Generalized Topologies: Exact Finite Theory and Alexandrov Structure of M-Normality"
   },
   {
    "time": "14:20–14:30",
    "speaker": "Deepika Kapoor",
    "title": "Polynomial contraction on Partial Extended b-metric spaces with application"
   },
   {
    "time": "14:30–14:40",
    "speaker": "Isha Devi",
    "title": "On c-Differential Uniformity of Trace-based Permutation Polynomials over Finite Fields of Characteristic Two"
   },
   {
    "time": "14:40–14:50",
    "speaker": "Kiran Rani",
    "title": "Fractal Functions in Lebesgue Spaces"
   },
   {
    "time": "14:50–15:00",
    "speaker": "Narinder Sharma"
   }
  ],
  "22-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Hiranya Kishore Dey"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Ananya Tripathi",
    "title": "Some rigidity results on gradient h-almost Yamabe solitons"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Aanchal",
    "title": "Some Characterizations of Mexican Hat Wavelet Transform"
   },
   {
    "time": "16:45–16:55",
    "speaker": "Archana Kumari",
    "title": "Local Criteria for joint continuity in Rees quotients of topologically ternary semigroup"
   },
   {
    "time": "16:55–17:05",
    "speaker": "Arkabrata Ghosh",
    "title": "A detail analysis of the rank of a certain family of elliptic curves"
   },
   {
    "time": "17:05–17:15",
    "speaker": "Arushi Goyal"
   },
   {
    "time": "17:15–17:25",
    "speaker": "Bhitali kosik",
    "title": "A Further Study of Polynomial g_{n,q} over Finite Fields"
   }
  ],
  "23-am": [
   {
    "time": "09:30–09:40",
    "speaker": "Harsh Vardhan Singh Chauhan"
   },
   {
    "time": "09:40–09:50",
    "speaker": "Abhay Kumar",
    "title": "Hyperbolic Tuples of Operators on Hilbert C*-Modules"
   },
   {
    "time": "09:50–10:00",
    "speaker": "Parveen Kumar",
    "title": "Mizoguchi-Takahashi Condensing Mappings via Measure of Noncompactness and Application"
   },
   {
    "time": "10:00–10:10",
    "speaker": "Saba Parween",
    "title": "Edge Even Graceful Labeling of Tadpole, Pan, and Generalized Spider Graphs"
   },
   {
    "time": "10:10–10:20",
    "speaker": "Shalni",
    "title": "On Graph-Theoretic Constructions of Linear Codes Using Rhotrix Submodules"
   },
   {
    "time": "10:20–10:30",
    "speaker": "Shubham Yadav",
    "title": "Ricci solitons from the perspectives of energy function"
   }
  ],
  "23-pm": [
   {
    "time": "14:00–14:10",
    "speaker": "Dinesh Kumar"
   },
   {
    "time": "14:10–14:20",
    "speaker": "Vikas Sharma",
    "title": "Characterizing Additive Maps through Inverse-Type Functional Identities"
   },
   {
    "time": "14:20–14:30",
    "speaker": "Mohd Mazhar Ansari"
   },
   {
    "time": "14:30–14:40",
    "speaker": "Aarti",
    "title": "Coefficient Estimates Related To Bi-univalent Functions"
   }
  ],
  "23-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Ramanpreet Kaur"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Jyotirmay Barman",
    "title": "Necessary and sufficient condition for several new weighted like Fefferman-Stein’s inequalities for the One-sided Hardy-Littlewood Maximal function on a special kind of Morrey like Space"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Liton Karmakar",
    "title": "Some new q-supercongruences modulo the third and fifth powers of a cyclotomic polynomial"
   },
   {
    "time": "16:45–16:55",
    "speaker": "Rekha KP",
    "title": "Order-Preserving Contractions on Rooted R-Trees: Fixed Point Properties and the Kaprekar Transformation"
   },
   {
    "time": "16:55–17:05",
    "speaker": "Rohit Kumar",
    "title": "Recurrence, Rigidity and Strong Hypercyclicity of C0-semigroups"
   },
   {
    "time": "17:05–17:15",
    "speaker": "Simran Bedi",
    "title": "Harmonic Shears with Singular Inner Function Dilatation"
   },
   {
    "time": "17:15–17:25",
    "speaker": "Somabbaa Devi R RA",
    "title": "Lower bound for the Geodesic Complexity of the surface of the Johnson solid J1"
   }
  ],
  "24-am": [
   {
    "time": "09:30–09:40",
    "speaker": "Malkesh Singh"
   },
   {
    "time": "09:40–09:50",
    "speaker": "Priyanka Singh"
   },
   {
    "time": "09:50–10:00",
    "speaker": "Sakshi Rani",
    "title": "Cut-Point Structure and Connectedness Properties in General Topology"
   },
   {
    "time": "10:00–10:10",
    "speaker": "Madan M Desai"
   }
  ]
 },
 "ms3": {
  "22-pm": [
   {
    "time": "14:00–14:20",
    "speaker": "Chandra Shekhar Pant",
    "invited": true
   },
   {
    "time": "14:20–14:40",
    "speaker": "Nitu Kumari",
    "invited": true
   },
   {
    "time": "14:40–14:50",
    "speaker": "Anchal Jaiswal",
    "title": "A Nonlinear Dynamical model of Human - Environment Interactions"
   },
   {
    "time": "14:50–15:00",
    "speaker": "Riya",
    "title": "Understanding the dynamics of Liver disease and the role of optimized healthcare incentives"
   },
   {
    "time": "15:00–15:10",
    "speaker": "SANSKRITI JAIN",
    "title": "Prey-Taxis Driven Turing Instability in a Herd-Forming Two-Strain Ecological Network"
   },
   {
    "time": "15:10–15:20",
    "speaker": "Vinita Meena",
    "title": "Analysis of Ebola Virus Disease Using Fractional Operator"
   }
  ],
  "22-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Kalyani Pal",
    "title": "Diffusion-driven disease dynamics under behavioral and healthcare constraints: a physics-informed neural network approach"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Prince Mor",
    "title": "Spatiotemporal Machine Learning for Groundwater-Level Forecasting and Water- Stress Risk Assessment in Punjab"
   },
   {
    "time": "16:35–16:45",
    "speaker": "TUSHITAA NARAYAN OJHA",
    "title": "A Novel AI Framework for Lung and Colon Cancer Detection: Analyzing the Efficacy of Ensemble Methods in Histopathological Analysis"
   },
   {
    "time": "16:45–16:55",
    "speaker": "Jasmine Kaur"
   }
  ],
  "23-am": [
   {
    "time": "09:30–09:40",
    "speaker": "Saloni Rathee",
    "title": "A Three-Delay IVGTT Glucose-Insulin Model with Saturating Peripheral Utilization and Delayed Hepatic Suppression"
   },
   {
    "time": "09:40–09:50",
    "speaker": "Ruchi Panwar",
    "title": "Trajectory planning using Neural network for a 4-DOF precision-spraying arm along with artificial bee colony approach based path"
   },
   {
    "time": "09:50–10:00",
    "speaker": "Laxman Singh",
    "title": "Graph-Guided Predictive Scheduling Using Petri Nets to Address Emergency Department Blocking and Waiting"
   },
   {
    "time": "10:00–10:10",
    "speaker": "Mehak Dhiman"
   }
  ]
 },
 "ms4": {
  "22-pm": [
   {
    "time": "14:00–14:10",
    "speaker": "Manisha Rao",
    "title": "Transient Analysis of M/M/∞ Queueing System with Server Failures and Repairs"
   },
   {
    "time": "14:10–14:20",
    "speaker": "Muskaan Saini",
    "title": "Cost Optimization for an Unreliable Machine Repair System with Two Retrial Orbits and Controlling arrivals"
   },
   {
    "time": "14:20–14:30",
    "speaker": "Shruti Raturi",
    "title": "Reliability Assessment and Critical Event Prioritization of Hydroelectric Power Plants using Fuzzy Fault Tree Analysis"
   },
   {
    "time": "14:30–14:40",
    "speaker": "Manya Singh"
   }
  ],
  "22-on": [
   {
    "time": "16:15–16:25",
    "speaker": "BHARTI KUNWAR",
    "title": "Evidence-Theoretic Reliability Evaluation of Multi-State Phased Mission Systems with Common Bus Performance Sharing and Interacting Failure Mechanisms"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Divyansh Gwari"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Paal Nesan J",
    "title": "AI-Driven Biometric Authentication Through Bayesian Inference and Probability"
   },
   {
    "time": "16:45–16:55",
    "speaker": "POOJA SANKHLA",
    "title": "Quantum Cryptography for next- Generation Cybersecurity"
   },
   {
    "time": "16:55–17:05",
    "speaker": "DSK Chakravarthy",
    "title": "Gauge symmetry and Percolation bounds for Context Rot, with design principles for attention in AI Systems"
   },
   {
    "time": "17:05–17:15",
    "speaker": "Sandra KS",
    "title": "Does Class-Conditional Conformal Coverage Hold in Hospitals Under Distribution Shift? A Size-Controlled Study with a Pre-Specified Confirmation Protocol"
   },
   {
    "time": "17:15–17:25",
    "speaker": "Anvi Bansal",
    "title": "Effect of On-Call Repairman Response Delay on Downtime in a Cold-Standby Frying Oil Circulation System"
   },
   {
    "time": "17:25–17:35",
    "speaker": "Ayushee Yadav",
    "title": "Which Enhancements Keep a Photo Real? A Controlled Study of Neural Restoration and False Positives in AI-Generated Image Detectors"
   }
  ],
  "23-am": [
   {
    "time": "09:30–09:40",
    "speaker": "Priya",
    "title": "Development of Neutrosophic Estimators for Population Mean Using Auxiliary Attribute Information"
   },
   {
    "time": "09:40–09:50",
    "speaker": "Aditi Singhal",
    "title": "EWMA Based Chain Ratio-Type-Exponential Estimators for Efficient Estimation in Time-Scaled Surveys"
   },
   {
    "time": "09:50–10:00",
    "speaker": "Vishal Kumar",
    "title": "Simulation-Based Performance Evaluation of Neutrosophic Exponential Imputation Estimators under Neutrosophic Ranked Set Sampling"
   },
   {
    "time": "10:00–10:10",
    "speaker": "Siddhant Tiwari",
    "title": "A Hybrid Quantum CNN with Quantum-Classical Feature Combination for Blood Cell Classification"
   },
   {
    "time": "10:10–10:20",
    "speaker": "RANJIT BISWAL",
    "title": "An NHPP-Based Software Reliability Growth Model Using a Generalized Lomax Testing-Effort Function"
   }
  ],
  "23-pm": [
   {
    "time": "14:00–14:10",
    "speaker": "Renu Kumari",
    "title": "Robust Regression-Based Logarithmic Estimators for Efficient Mean Estimation in Ranked Set Sampling"
   },
   {
    "time": "14:10–14:20",
    "speaker": "ALIYU MUHAMMAD KHALID"
   },
   {
    "time": "14:20–14:30",
    "speaker": "Aradhana Narang",
    "title": "Static and Dynamic Stability in Role Dependent Continuous Evolutionary Games"
   },
   {
    "time": "14:30–14:40",
    "speaker": "Neha Dhankhar",
    "title": "AN INTEGRATED ANALYTICAL FRAMEWORK FOR EMPLOYEE ATTRITION MODELLING"
   }
  ],
  "23-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Navneet Kaur"
   },
   {
    "time": "16:25–16:35",
    "speaker": "S.Sowmiya ,Dr.A.Usha",
    "title": "Adaptive Fourier Spectral Regularisation for Noise -Robust MRI Reconstruction"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Rachna Sharma",
    "title": "Tweedie-Loss Gradient Boosting for Zero-Inflated Next-Day Rainfall Prediction over Delhi"
   },
   {
    "time": "16:45–16:55",
    "speaker": "Prashant Kumar",
    "title": "Dual-Brain Adaptive Networks: Efficient Lifelong Learning via Neuron Isolation and Sleep Con solidation"
   },
   {
    "time": "16:55–17:05",
    "speaker": "Poorvi Sharma",
    "title": "Availability analysis of tree-structured multi-state systems incorporating performance sharing and transmission loss"
   },
   {
    "time": "17:05–17:15",
    "speaker": "POOJA SANKHLA",
    "title": "Quantum Cryptography for next- Generation Cybersecurity"
   },
   {
    "time": "17:15–17:25",
    "speaker": "Aryan Raosaheb Doule"
   }
  ]
 },
 "ms5": {
  "22-pm": [
   {
    "time": "14:00–14:20",
    "speaker": "Dr. Amit Tomar",
    "invited": true
   },
   {
    "time": "14:20–14:40",
    "speaker": "Dr. Antim Chauhan",
    "invited": true
   },
   {
    "time": "14:40–14:50",
    "speaker": "Ankit Kumar"
   },
   {
    "time": "14:50–15:00",
    "speaker": "Ankita"
   },
   {
    "time": "15:00–15:10",
    "speaker": "Bhupendra kumar",
    "title": "Free Vibration Analysis of Porous Functionally Graded Sandwich Beams on a Pasternak Elastic Foundation Using Timoshenko Beam Theory"
   },
   {
    "time": "15:10–15:20",
    "speaker": "Deepak Kumar",
    "title": "A class of oscillation-free discontinuous Galerkin method for hyperbolic conservation laws"
   }
  ],
  "22-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Anil Kumar",
    "title": "Computational Simulation of Suspended Nanoparticle Blood Flow with Permeability Parameter Analysis under Optical Signal Transmission"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Arambam Bickyrose Chanu"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Hema Sharma",
    "title": "A Comprehensive Symmetry Study of the (4+1)-dimensional extended Fokas Equation: Optimal Systems and Conservation Laws"
   },
   {
    "time": "16:45–16:55",
    "speaker": "Hemlata"
   },
   {
    "time": "16:55–17:05",
    "speaker": "Divya Rani",
    "title": "Reflection of Plane Waves in an Initially Stressed Nonlocal Thermoelastic Half-Space with Fractional Three-Phase-Lag Heat Conduction"
   }
  ],
  "23-am": [
   {
    "time": "09:30–09:50",
    "speaker": "Dr. Venu Gopal",
    "invited": true
   },
   {
    "time": "09:50–10:00",
    "speaker": "Jahanvi"
   },
   {
    "time": "10:00–10:10",
    "speaker": "Mayuri Rodge"
   },
   {
    "time": "10:10–10:20",
    "speaker": "Rachit Rawat"
   },
   {
    "time": "10:20–10:30",
    "speaker": "Divya Khapra",
    "title": "Shock wave structure in carbon dioxide for different equation of state"
   }
  ]
 },
 "ms6": {
  "22-pm": [
   {
    "time": "14:00–14:20",
    "speaker": "Aastha Malhotra Makkar",
    "invited": true
   },
   {
    "time": "14:20–14:30",
    "speaker": "Aarti"
   },
   {
    "time": "14:30–14:40",
    "speaker": "Jatin Kumar",
    "title": "A NOTE On nth-POWER m-PARANORMAL OPERATOR"
   },
   {
    "time": "14:40–14:50",
    "speaker": "Khalid Muzaffar Rather"
   },
   {
    "time": "14:50–15:00",
    "speaker": "Palika Prabhakar"
   },
   {
    "time": "15:00–15:10",
    "speaker": "Parneet Kaur",
    "title": "Approximation of set-valued fractal for countable data sets"
   }
  ],
  "22-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Kajal Negi"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Thuisem Shadang",
    "title": "WEIGHTED COMPOSITION OPERATORS ON CARTAN DOMAINS OF TYPE IV VIA HUA DOMAINS"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Vidya Sagar"
   }
  ],
  "23-am": [
   {
    "time": "09:30–09:50",
    "speaker": "Manu Rohilla",
    "invited": true
   },
   {
    "time": "09:50–10:00",
    "speaker": "Ankit Kumar",
    "title": "Stabilized Virtual Element Method for the Sobolev Equation with Convection"
   },
   {
    "time": "10:00–10:10",
    "speaker": "Sparsh"
   },
   {
    "time": "10:10–10:20",
    "speaker": "Sagata Ram"
   },
   {
    "time": "10:20–10:30",
    "speaker": "Mehak"
   }
  ]
 },
 "ms7": {
  "22-pm": [
   {
    "time": "14:00–14:20",
    "speaker": "Namita",
    "invited": true
   },
   {
    "time": "14:20–14:30",
    "speaker": "Dhriti",
    "title": "Recent Advances in DNA Cryptography"
   },
   {
    "time": "14:30–14:40",
    "speaker": "Manisha",
    "title": "Non-Abelian Group-Based Algebraic Cryptography for Cybersecurity and Post-Quantum Security: A Systematic Review of Mathematical Foundations, Constructions, and Cryptanalysis"
   }
  ],
  "22-on": [
   {
    "time": "16:15–16:35",
    "speaker": "Special invitee (to be announced)",
    "invited": true
   },
   {
    "time": "16:35–16:55",
    "speaker": "Special invitee (to be announced)",
    "invited": true
   },
   {
    "time": "16:55–17:05",
    "speaker": "Ajay Kumar",
    "title": "A Novel Symmetric Phase-Exchange Gate for Depth-Optimal Multipartite GHZ Synthesis and Threshold Quantum Secret Sharing"
   },
   {
    "time": "17:05–17:15",
    "speaker": "Alok",
    "title": "Design Quantum Secure Authentication Framework for Forensic Science Using Artificial Intelligence"
   }
  ],
  "23-pm": [
   {
    "time": "14:00–14:20",
    "speaker": "Shivani Dubey",
    "invited": true
   },
   {
    "time": "14:20–14:30",
    "speaker": "Shrikant Chaini",
    "title": "Enhanced Lattice-Based Public Key Cryptosystem Using the Properties of Derogatory Matrices"
   }
  ],
  "23-on": [
   {
    "time": "16:15–16:35",
    "speaker": "Special invitee (to be announced)",
    "invited": true
   },
   {
    "time": "16:35–16:45",
    "speaker": "Vipin Yadav",
    "title": "Dual Image Optical Cryptosystem in the Fresnel Domain Using EMD and Reed–Solomon Codes for Noise-Resilient Transmission"
   },
   {
    "time": "16:45–16:55",
    "speaker": "Supriya K",
    "title": "Physics-Informed Predictive Control Optimization for Off-Grid, Solar-Powered Aeroponic Automation in Controlled Environment Agriculture (CEA)."
   },
   {
    "time": "16:55–17:05",
    "speaker": "Shreya Shekhar",
    "title": "Information Theory and Password Security: An Analysis of Human-Generated Password"
   },
   {
    "time": "17:05–17:15",
    "speaker": "Pooja Yadav"
   },
   {
    "time": "17:15–17:25",
    "speaker": "Hemant Kumar",
    "title": "A Deep Learning Approach for Image Recovery from Unequal Modulus Decomposition-Based Optical Encryption"
   }
  ]
 },
 "ms8": {
  "22-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Anuj Kumar Srivastav"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Shashi Kala Meena"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Govind Kumar",
    "title": "A Novel Laguerre Polynomial-Based Operational Matrix Method for Coupled Fractional Differential Equations"
   }
  ],
  "23-am": [
   {
    "time": "09:30–09:50",
    "speaker": "Dr. Sumit Malik",
    "invited": true
   },
   {
    "time": "09:50–10:00",
    "speaker": "Anshu",
    "title": "Controlled stabilization of unstable rotating drops in extensional forcing"
   },
   {
    "time": "10:00–10:10",
    "speaker": "Shivani Kumari",
    "title": "Constraints on hybrid model of viscous and variable generalized Chaplygin gas"
   },
   {
    "time": "10:10–10:20",
    "speaker": "Nitish Kumar Chaihan"
   },
   {
    "time": "10:20–10:30",
    "speaker": "Anjali",
    "title": "A Fractional-Order SHTRI Model for Rumor Dynamics with Social Reinforcement: Analysis and PINN-Based Validation"
   }
  ],
  "23-pm": [
   {
    "time": "14:00–14:20",
    "speaker": "Prof. C. P. Singh",
    "invited": true
   },
   {
    "time": "14:20–14:40",
    "speaker": "Dr. Shaily",
    "title": "The Bayesian and ANN-PINN observations in Late-Time Cosmology"
   },
   {
    "time": "14:40–14:50",
    "speaker": "Vidhi Tayal",
    "title": "Constraining f (R, T ) = R + 2λT gravity with a parametrised effective equation of state: MCMC versus Nested Sampling"
   },
   {
    "time": "14:50–15:00",
    "speaker": "Rohit Kumar",
    "title": "Cosmological Dynamics in Logarithmic f(T,L_{m}) Gravity with a Parameterized Deceleration Parameter"
   },
   {
    "time": "15:00–15:10",
    "speaker": "Anirban Mohonta Ayon",
    "title": "Active Galactic Nuclei as Secondary Distance Indicators: Probing Cosmology Beyond the Supernova Redshift Range"
   }
  ],
  "23-on": [
   {
    "time": "16:15–16:35",
    "speaker": "Dr. Prachi Rohit Agrawal",
    "invited": true
   },
   {
    "time": "16:35–16:45",
    "speaker": "Simran Tanwar",
    "title": "Constraints on cosmological models in Rastall gravity through parametrization of deceleration parameter"
   },
   {
    "time": "16:45–16:55",
    "speaker": "Lokesh Chander",
    "title": "Observational Constraints on Power-Law Decaying Vacuum Energy with Adiabatic Particle Creation"
   },
   {
    "time": "16:55–17:05",
    "speaker": "Rajalaxmi Jena"
   },
   {
    "time": "17:05–17:15",
    "speaker": "Sagar V. Soni",
    "title": "Compact star models in Einstein-Cartan gravity: The Finch-Skea Ansatz with spin-density effects"
   }
  ],
  "24-am": [
   {
    "time": "09:30–09:50",
    "speaker": "Dr. Bhavneet Kaur",
    "invited": true
   }
  ]
 },
 "ms9": {
  "22-pm": [
   {
    "time": "14:00–14:10",
    "speaker": "Anju",
    "title": "Interference–Power Trade-off in WSN Routing Using Petri Net Execution"
   },
   {
    "time": "14:10–14:20",
    "speaker": "Dumita",
    "title": "Frank-Based Aggregation Operators for Diamond Intuitionistic Fuzzy Information: Theory and Applications to Multi-Criteria Decision-Making"
   },
   {
    "time": "14:20–14:30",
    "speaker": "Jay Paliwal"
   },
   {
    "time": "14:30–14:40",
    "speaker": "PRATIMA NEGI"
   }
  ],
  "22-on": [
   {
    "time": "16:15–16:25",
    "speaker": "JAYASHRI P",
    "title": "An Integrated Sustainable EOQ Model for Fresh Agricultural Products with Eco-Friendly Packaging, Green Investment, Waste-Disposal Costs and Trade Credit"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Lima Pattanaik",
    "title": "A MILP-Based Mathematical Optimization Framework for Energy-Efficient Scheduling in Garment Manufacturing"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Nishi Kumari",
    "title": "A Novel Graph-Based Entropy Measure for Uncertainty Analysis in Complex Graph Systems and Networks"
   }
  ],
  "23-am": [
   {
    "time": "09:30–09:40",
    "speaker": "Rashmi Pawar",
    "title": "Granular Ball Twin Support Vector Regression: An Application to Stock Market Analysis"
   },
   {
    "time": "09:40–09:50",
    "speaker": "Taniya Mittal",
    "title": "A Novel Software Reliability Growth Model Incorporating a Gumbel Testing-Effort Function and Carrying Cost"
   },
   {
    "time": "09:50–10:00",
    "speaker": "Sauradeepa Raha",
    "title": "Sensitivity Analysis of TOPSIS-Based Stock Rankings with Equal and Variable Weights"
   }
  ],
  "23-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Raveena R",
    "title": "An Integrated Interval-Valued Intuitionistic Fuzzy ELECTRE-VIKOR Approach for Sustainable Pharmaceutical Supplier Selection"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Sonal",
    "title": "A Population Learning Enhanced Jaya Algorithm for Economic Load Dispatch Problem"
   },
   {
    "time": "16:35–16:45",
    "speaker": "SUCHETA NAYAK",
    "title": "A Data-Driven Framework for Financial forecasting: A Methodological Demonstration"
   },
   {
    "time": "16:45–16:55",
    "speaker": "Gautam Singh",
    "title": "A Hybrid Pseudo-Experimental Bayesian Framework for Multi-Response Optimization of Fiber Laser Welding of AA5754 Alloy"
   },
   {
    "time": "16:55–17:05",
    "speaker": "Uday Sharma"
   }
  ]
 },
 "ms11": {
  "22-pm": [
   {
    "time": "14:00–14:10",
    "speaker": "Dr. Madhukant Sharma",
    "title": "Neutral Fractional Volterra Delay Equations with Weakly Singular Kernel: Analytical and Numerical Study"
   },
   {
    "time": "14:10–14:20",
    "speaker": "Dr. Sharad Dwivedi",
    "title": "Depinning of Domain Walls in a Notched Ferromagnetic Nanostrip"
   },
   {
    "time": "14:20–14:30",
    "speaker": "Dr. Saurabh Kumar Katiyar",
    "title": "A revisit of fractal theory and fractal interpolation functions"
   },
   {
    "time": "14:30–14:40",
    "speaker": "Dr. Sanjeev Singh",
    "title": "Geometric properties of Bessel and regular Coulomb wave functions"
   },
   {
    "time": "14:40–14:50",
    "speaker": "Dr. Brajesh Kumar Jha",
    "title": "Mathematical Modeling of Calcium Dynamics in Nerve Cells under Linguistic Uncertainty and Memory Effect"
   },
   {
    "time": "14:50–15:00",
    "speaker": "Dr. Pratima Rai",
    "title": "Numerical Approximation of two-dimensional singularly perturbed parabolic degenerate problems"
   }
  ],
  "22-on": [
   {
    "time": "16:15–16:25",
    "speaker": "Dr. Navneet Lal Sharma"
   },
   {
    "time": "16:25–16:35",
    "speaker": "Dr. Ram Prasad Yadav",
    "title": "Numerical Analysis of Singularly Perturbed Problems with Discontinuous Data Using Discontinuous Galerkin Method"
   },
   {
    "time": "16:35–16:45",
    "speaker": "Harichandan Nayak",
    "title": "Domain wall dynamics in tetragonal magnetostrictive materials under Rashba, voltage-induced electric fields and nonlinear damping effects"
   },
   {
    "time": "16:45–16:55",
    "speaker": "Sandeep Kumar"
   },
   {
    "time": "16:55–17:05",
    "speaker": "Shaheena Azeez"
   },
   {
    "time": "17:05–17:15",
    "speaker": "Pavjeet Singh"
   }
  ],
  "23-am": [
   {
    "time": "09:30–09:40",
    "speaker": "Manoj Rawal"
   },
   {
    "time": "09:40–09:50",
    "speaker": "Bhawana Chauhan"
   }
  ]
 }
};
