export type CareerPosition = {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
  descriptionHtml: string;
};

export const careerPositions: CareerPosition[] = [
  {
    id: "embedded-engineer",
    title: "Embedded Systems Engineer",
    department: "R&D",
    type: "Full-time",
    location: "Pune, India",
    summary: "Design and develop firmware for agriculture automation, ESP controllers, and IoT products.",
    descriptionHtml: `
      <p>We are looking for an Embedded Systems Engineer to join our R&D team at EasyGo Technologies, Pune.</p>
      <h4>Responsibilities</h4>
      <ul>
        <li>Develop embedded firmware for microcontrollers (8051, ARM Cortex-M, ESP32 class platforms).</li>
        <li>Design and implement communication protocols (RS-485, Modbus, wireless modules).</li>
        <li>Work on agriculture automation, gas monitoring, and industrial control products.</li>
        <li>Collaborate with hardware team on schematic review and PCB bring-up.</li>
        <li>Create technical documentation, test plans, and production support guides.</li>
      </ul>
      <h4>Requirements</h4>
      <ul>
        <li>B.E./B.Tech in Electronics, E&amp;TC, or Instrumentation (2–5 years experience).</li>
        <li>Strong C/C++ programming and debugging skills.</li>
        <li>Experience with RTOS, timers, ADC/DAC, and peripheral drivers.</li>
        <li>Familiarity with industrial protocols is a plus.</li>
      </ul>
    `,
  },
  {
    id: "hardware-designer",
    title: "Hardware Design Engineer",
    department: "Product Engineering",
    type: "Full-time",
    location: "Pune, India",
    summary: "PCB design and hardware development for power electronics and embedded products.",
    descriptionHtml: `
      <p>EasyGo Technologies is hiring a Hardware Design Engineer for our Product Engineering team.</p>
      <h4>Responsibilities</h4>
      <ul>
        <li>Design analog and digital circuits for ESP controllers, SCR firing cards, and sensor interfaces.</li>
        <li>Create multi-layer PCB layouts and manage BOM optimization.</li>
        <li>Perform EMC/EMI considerations and thermal analysis.</li>
        <li>Support prototype validation, DFM, and transition to manufacturing.</li>
      </ul>
      <h4>Requirements</h4>
      <ul>
        <li>B.E./M.E. in Electronics with 2+ years in hardware design.</li>
        <li>Proficiency in Altium / KiCad or similar EDA tools.</li>
        <li>Understanding of power electronics and industrial environments.</li>
        <li>Knowledge of compliance standards (IEC, IS) is desirable.</li>
      </ul>
    `,
  },
  {
    id: "qa-engineer",
    title: "Quality Assurance Engineer",
    department: "Operations",
    type: "Full-time",
    location: "Pune, India",
    summary: "Ensure product quality through testing, process control, and customer support.",
    descriptionHtml: `
      <p>Join EasyGo as a Quality Assurance Engineer and help deliver reliable products to our industrial clients.</p>
      <h4>Responsibilities</h4>
      <ul>
        <li>Develop and execute test procedures for embedded and power electronics products.</li>
        <li>Manage incoming inspection, in-process checks, and final acceptance testing.</li>
        <li>Investigate field failures and implement corrective actions.</li>
        <li>Maintain ISO-oriented quality documentation and traceability.</li>
      </ul>
      <h4>Requirements</h4>
      <ul>
        <li>Diploma or B.E. in Electronics with QA experience in manufacturing.</li>
        <li>Hands-on with oscilloscopes, multimeters, and functional test jigs.</li>
        <li>Strong attention to detail and problem-solving skills.</li>
        <li>Experience with electronics assembly and rework is a plus.</li>
      </ul>
    `,
  },
];

export function getCareerById(id: string): CareerPosition | undefined {
  return careerPositions.find((p) => p.id === id);
}