"use client";

import React, { useState, useEffect } from "react";

// Types for CPL Data
interface CPLData {
  id: number;
  code: string;
  name: string;
  score: number | null;
  status: "tercapai" | "belum_tercapai" | "belum_ditempuh";
  courses: { code: string; name: string; sks: number; grade: number }[];
}

// Types for Semester Grades (Matched with new Figma screenshot details)
interface CourseGrade {
  code: string;
  name: string;
  sks: number;
  semester: number;
  uk1: number; // Tugas
  uk2: number; // UTS
  uk3: number; // UAS
  uk4: number; // Partisipatif
  uk5: number; // Proyek
  nilaiAkhir: number;
  nilaiSkala100: number;
  gradeLetter: string;
  cplMapped: string[];
}

const cplListInitial: CPLData[] = [
  {
    id: 1,
    code: "CPL 1",
    name: "Sikap dan Tata Nilai (Menerapkan nilai-nilai Pancasila dan etika profesi)",
    score: 82,
    status: "tercapai",
    courses: [
      { code: "UNI101", name: "Pendidikan Pancasila", sks: 2, grade: 85 },
      { code: "TIO3002", name: "Pengantar Teknik Industri", sks: 2, grade: 80 },
    ],
  },
  {
    id: 2,
    code: "CPL 2",
    name: "Penguasaan Pengetahuan (Menguasai konsep matematika, sains, dan prinsip rekayasa)",
    score: 78,
    status: "belum_tercapai",
    courses: [
      { code: "TIO3102", name: "Kalkulus I", sks: 3, grade: 75.8 },
      { code: "BIO3303", name: "Fisika Teknik Industri", sks: 2, grade: 71.9 },
    ],
  },
  {
    id: 3,
    code: "CPL 3",
    name: "Keterampilan Kerja Umum (Mampu menerapkan pemikiran logis, kritis, dan sistematis)",
    score: 88,
    status: "tercapai",
    courses: [
      { code: "TIO3401", name: "Metodologi Penelitian", sks: 2, grade: 90.1 },
      { code: "TIO3201", name: "Statistika Industri I", sks: 3, grade: 86.5 },
    ],
  },
  {
    id: 4,
    code: "CPL 4",
    name: "Keterampilan Kerja Khusus (Mampu merancang, memperbaiki, dan mengoperasikan sistem terintegrasi)",
    score: 85,
    status: "tercapai",
    courses: [
      { code: "TIO3301", name: "Perencanaan & Pengendalian Produksi", sks: 3, grade: 91.2 },
      { code: "TIO3302", name: "Desain Sistem Kerja & Ergonomi", sks: 4, grade: 83.8 },
    ],
  },
  {
    id: 5,
    code: "CPL 5",
    name: "Mampu memformulasi dan menyelesaikan masalah rekayasa sistem industri",
    score: 75,
    status: "belum_tercapai",
    courses: [
      { code: "TIO3303", name: "Penelitian Operasional I", sks: 3, grade: 74.5 },
      { code: "TIO3402", name: "Analisis Keputusan", sks: 2, grade: 87.0 },
    ],
  },
  {
    id: 6,
    code: "CPL 6",
    name: "Mampu merancang eksperimen dan menganalisis data rekayasa",
    score: null,
    status: "belum_ditempuh",
    courses: [],
  },
  {
    id: 7,
    code: "CPL 7",
    name: "Mampu menggunakan metode, keterampilan, dan peralatan teknik modern untuk praktik rekayasa",
    score: 86,
    status: "tercapai",
    courses: [
      { code: "TIO3303", name: "Simulasi Komputer", sks: 3, grade: 93.8 },
      { code: "TIO3304", name: "Sistem Informasi Industri", sks: 3, grade: 84.5 },
    ],
  },
  {
    id: 8,
    code: "CPL 8",
    name: "Memiliki tanggung jawab profesional, sosial, dan kepedulian lingkungan",
    score: null,
    status: "belum_ditempuh",
    courses: [],
  },
  {
    id: 9,
    code: "CPL 9",
    name: "Mampu berkomunikasi secara efektif baik lisan maupun tulisan",
    score: 83,
    status: "tercapai",
    courses: [
      { code: "BIO3305", name: "Kimia Dasar", sks: 2, grade: 84.1 },
      { code: "BIO3306", name: "Praktikum Kimia Dasar", sks: 1, grade: 89.2 },
    ],
  },
  {
    id: 10,
    code: "CPL 10",
    name: "Mampu belajar sepanjang hayat dan beradaptasi terhadap perubahan",
    score: null,
    status: "belum_ditempuh",
    courses: [],
  },
];

// Exactly 19 courses as shown in the figma counter and matching student transcript
const courseGradesInitial: CourseGrade[] = [
  // Semester 1
  { code: "BIO3303", name: "Fisika Teknik Industri", sks: 2, semester: 1, uk1: 0, uk2: 50, uk3: 50, uk4: 0, uk5: 0, nilaiAkhir: 71.90, nilaiSkala100: 71.90, gradeLetter: "B", cplMapped: ["CPL 2"] },
  { code: "BIO3304", name: "Praktikum Fisika Industri", sks: 1, semester: 1, uk1: 0, uk2: 45, uk3: 45, uk4: 0, uk5: 0, nilaiAkhir: 67.60, nilaiSkala100: 67.60, gradeLetter: "B", cplMapped: ["CPL 2"] },
  { code: "BIO3305", name: "Kimia Dasar", sks: 2, semester: 1, uk1: 0, uk2: 55, uk3: 55, uk4: 0, uk5: 0, nilaiAkhir: 84.10, nilaiSkala100: 84.10, gradeLetter: "A-", cplMapped: ["CPL 9"] },
  { code: "BIO3306", name: "Praktikum Kimia Dasar", sks: 1, semester: 1, uk1: 0, uk2: 60, uk3: 60, uk4: 0, uk5: 0, nilaiAkhir: 89.20, nilaiSkala100: 89.20, gradeLetter: "A", cplMapped: ["CPL 9"] },
  { code: "TIO3102", name: "Kalkulus I", sks: 3, semester: 1, uk1: 10, uk2: 70, uk3: 75, uk4: 10, uk5: 0, nilaiAkhir: 75.80, nilaiSkala100: 75.80, gradeLetter: "B+", cplMapped: ["CPL 2"] },
  // Semester 2
