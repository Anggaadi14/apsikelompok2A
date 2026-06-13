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
