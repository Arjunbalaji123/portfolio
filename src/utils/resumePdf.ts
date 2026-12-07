/**
 * Generates a valid, self-contained single-page PDF 1.4 document of
 * Arjun Balaji S's resume without external dependencies or fabricated data.
 */

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '–' || ch === '—') return '-';
      if (ch === '·' || ch === '•') return '|';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

interface TextLine {
  text: string;
  size: number;
  font: 'F1' | 'F2';
  color: [number, number, number];
  gapBefore?: number;
  lineHeight?: number;
  indent?: number;
  ruleAfter?: boolean;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function buildResumePdfBlob(): Blob {
  const items: TextLine[] = [
    {
      text: 'ARJUN BALAJI S',
      size: 19,
      font: 'F2',
      color: [0.1, 0.1, 0.12],
      lineHeight: 20,
    },
    {
      text: 'Aspiring Software Development Engineer | Full Stack Developer',
      size: 10,
      font: 'F2',
      color: [0.75, 0.36, 0.16],
      lineHeight: 13.5,
    },
    {
      text: '+91 9789645766 | sbalajiarjun@gmail.com | github.com/Arjunbalaji123 | linkedin.com/in/arjun-balaji-s-288b9331b',
      size: 8.3,
      font: 'F1',
      color: [0.3, 0.3, 0.35],
      lineHeight: 13,
      ruleAfter: true,
    },
    {
      text: 'SUMMARY',
      size: 10.5,
      font: 'F2',
      color: [0.75, 0.36, 0.16],
      gapBefore: 6,
      lineHeight: 13,
    },
  ];

  const summary =
    'Third-year M.Sc. Software Systems student at Coimbatore Institute of Technology (CIT), passionate about software engineering, problem-solving, and building efficient, reliable, and meaningful applications. Experienced in developing full-stack applications with React, Angular, Node.js, Express.js, PostgreSQL, and MySQL.';
  for (const line of wrapText(summary, 96)) {
    items.push({ text: line, size: 9, font: 'F1', color: [0.18, 0.18, 0.2], lineHeight: 11.8 });
  }

  items.push({
    text: 'EDUCATION',
    size: 10.5,
    font: 'F2',
    color: [0.75, 0.36, 0.16],
    gapBefore: 7,
    lineHeight: 13,
  });
  items.push({
    text: 'M.Sc. Software Systems - Coimbatore Institute of Technology (CIT) | CGPA: 7.93',
    size: 9,
    font: 'F2',
    color: [0.12, 0.12, 0.15],
    lineHeight: 11.8,
  });
  items.push({
    text: 'Higher Secondary Certificate (Class XII) - Vidhya Vikashni | 86%',
    size: 9,
    font: 'F1',
    color: [0.22, 0.22, 0.25],
    lineHeight: 11.8,
  });
  items.push({
    text: 'Secondary School Leaving Certificate (Class X) - Vidhya Vikashni | 81%',
    size: 9,
    font: 'F1',
    color: [0.22, 0.22, 0.25],
    lineHeight: 11.8,
    ruleAfter: true,
  });

  items.push({
    text: 'TECHNICAL SKILLS',
    size: 10.5,
    font: 'F2',
    color: [0.75, 0.36, 0.16],
    gapBefore: 7,
    lineHeight: 13,
  });
  const skillRows = [
    'Programming Languages: Python, Java, C, C++, JavaScript, TypeScript',
    'Frontend Development: HTML, CSS, React, Angular, Bootstrap',
    'Backend Development: Node.js, Express.js, REST APIs',
    'Database Management: MySQL, PostgreSQL',
    'Tools and Platforms: Git, GitHub, Docker',
  ];
  for (const row of skillRows) {
    items.push({ text: row, size: 9, font: 'F1', color: [0.18, 0.18, 0.2], lineHeight: 11.8 });
  }

  items.push({
    text: 'FEATURED PROJECTS',
    size: 10.5,
    font: 'F2',
    color: [0.75, 0.36, 0.16],
    gapBefore: 7,
    lineHeight: 13,
  });

  const projects = [
    {
      title: 'SKILLPROOF - Skill Verification & Portfolio Platform | github.com/Arjunbalaji123/SkillProof',
      tech: 'React, Node.js, Express.js, PostgreSQL, JWT, REST APIs',
      bullets: [
        '- Developed a full-stack platform for skill verification and professional portfolio management, implementing authentication, REST APIs, and PostgreSQL-based user and assessment management.',
        '- Built project verification and certification tracking features to help users manage and showcase their verified skills.',
      ],
    },
    {
      title: 'DROP - Peer-to-Peer Storage Marketplace | github.com/Arjunbalaji123/Angular-Storage-Management',
      tech: 'Angular, TypeScript, Bootstrap, Angular Signals, Angular Router',
      bullets: [
        '- Developed a responsive peer-to-peer storage marketplace using Angular and TypeScript.',
        '- Implemented application routing, authentication, CAPTCHA verification, reactive form validation, search, and filtering functionality using Angular Signals.',
      ],
    },
    {
      title: 'AETHER - Interactive Digital Museum | github.com/Arjunbalaji123/AETHER-Interactive-Digital-Museum-of-the-Future',
      tech: 'HTML, CSS, JavaScript, Responsive Web Design',
      bullets: [
        '- Developed an interactive digital museum featuring digital exhibitions, timelines, favorites, and archive browsing.',
        '- Implemented dynamic user interactions and responsive UI components using JavaScript, HTML, and CSS.',
      ],
    },
  ];

  for (const p of projects) {
    for (const line of wrapText(p.title, 96)) {
      items.push({
        text: line,
        size: 8.8,
        font: 'F2',
        color: [0.12, 0.12, 0.15],
        gapBefore: 2,
        lineHeight: 10.8,
      });
    }
    items.push({
      text: p.tech,
      size: 8.2,
      font: 'F1',
      color: [0.65, 0.32, 0.14],
      lineHeight: 10.2,
    });
    for (const b of p.bullets) {
      for (const line of wrapText(b, 96)) {
        items.push({
          text: line,
          size: 8.4,
          font: 'F1',
          color: [0.22, 0.22, 0.25],
          indent: 8,
          lineHeight: 10.4,
        });
      }
    }
  }

  items.push({
    text: 'ACHIEVEMENTS & RECOGNITION',
    size: 10.5,
    font: 'F2',
    color: [0.75, 0.36, 0.16],
    gapBefore: 7,
    lineHeight: 13,
  });
  const achievements = [
    '- Smart India Hackathon (SIH) - 2025 & 2026: Participated in national-level problem-solving challenges.',
    '- Edutunter - Hackathon Finalist: Advanced to the final round among 250 participating teams by developing and presenting a technical solution to a real-world problem.',
    '- Innovatex - Second-Round Selection: Advanced to the second round through innovative problem-solving and technical project development.',
    '- NCC - A Certificate Holder: Achieved Lance Corporal rank and secured 2nd rank in school.',
    '- Ball Badminton - District-Level Player: Earned District-Level Runner-up recognition.',
    '- Cricket - CIT Alumni Trophy: Earned Runner-up recognition in the CIT Alumni Trophy tournament.',
  ];
  for (const ach of achievements) {
    for (const line of wrapText(ach, 96)) {
      items.push({
        text: line,
        size: 8.6,
        font: 'F1',
        color: [0.2, 0.2, 0.24],
        lineHeight: 11,
      });
    }
  }

  let y = 762;
  const left = 44;
  const ops: string[] = [];

  for (const item of items) {
    if (item.gapBefore) y -= item.gapBefore;
    if (y < 36) break;
    const x = left + (item.indent ?? 0);
    const [r, g, b] = item.color;
    ops.push('BT');
    ops.push(`/${item.font} ${item.size} Tf`);
    ops.push(`${r} ${g} ${b} rg`);
    ops.push(`1 0 0 1 ${x} ${y} Tm`);
    ops.push(`(${escapePdfText(item.text)}) Tj`);
    ops.push('ET');
    y -= item.lineHeight ?? item.size + 2.5;

    if (item.ruleAfter) {
      ops.push('0.82 0.82 0.85 RG');
      ops.push('0.6 w');
      ops.push(`${left} ${y + 3} m 568 ${y + 3} l S`);
      y -= 4;
    }
  }

  const streamContent = ops.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadResumePdf(): void {
  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Arjun_Balaji_S_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
