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
