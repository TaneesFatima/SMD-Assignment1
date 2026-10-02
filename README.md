# FAST Connect

A reimagined FAST FLEX student portal for **SMD Assignment 1**, built with React Native and Expo.

FAST Connect addresses one core student problem: **students have no proactive way to know when their academic data changes, and once an update appears, they often have to manually work out what it means for their studies.**

The application addresses both parts of this problem:

- **Academic Notifications** provide proactive in-app updates for marks, grades, attendance, fee challans, and course feedback. Tapping a notification opens the relevant screen when a corresponding module is available.
- **Academic Calculators** help students interpret their data, including how many classes they can still miss while maintaining a target attendance percentage and how grades may affect their SGPA/CGPA.

---

## Problem

Students often have to repeatedly check the university portal to discover whether marks, grades, attendance updates, fee challans, or course feedback have been posted.

Even after an academic update becomes available, students may still need to manually calculate or interpret its impact. For example:

- How many more classes can I miss while maintaining my target attendance?
- How will my current grades affect my SGPA?
- What could my CGPA look like before the official portal update?
- Which academic update requires my attention?

FAST Connect provides a mobile-first solution by combining **academic update awareness** with **academic data interpretation and calculations**.

The application uses mock/demo data rather than connecting to a live FLEX backend.

---

## Features

| Screen | What it does |
| --- | --- |
| **Home** | Personalized overview showing SGPA, roll number/section, previous CGPA, quick-access modules, and academic update information |
| **Academic Dashboard** | Presents meaningful academic information through a Bar Chart (attendance by course), Line Chart (attendance trend), and a per-course Pie Chart showing marks broken down by assessment type |
| **Marks & Grades** | Per-course cards that expand into FLEX-style assessment tables showing Assignment, Quiz, Sessional-I, Sessional-II, Project, and Final Exam information with weightage, average, minimum, and maximum where available |
| **Attendance** | Displays per-course attendance percentage, risk status, and how many classes can still be missed or how many are needed to reach a target |
| **SGPA / CGPA Calculator** | Allows students to enter course grades and credit hours to calculate SGPA and project CGPA before official portal updates |
| **Fee Challan** | Displays the current unpaid challan, fee breakdown, payment flow, and payment history |
| **Transcript** | Displays semester-by-semester academic results; the in-progress semester updates as grades become available and ungraded courses remain pending |
| **Course Feedback** | Displays per-course feedback submission status and allows students to access the feedback module from Home or the relevant notification |
| **Notifications** | Provides an inbox of academic update notifications. Notifications use a data-driven `targetView` so tapping one can open its relevant screen |
| **Simulate New Update** | Cycles through simulated academic update events such as quiz marks, sessional marks, final grades, attendance warnings, and fee reminders to demonstrate dynamic state changes and the notification-to-screen flow |

The application does not require a live backend. The simulated updates demonstrate how the interface would respond when underlying academic data changes.

---



## Testing

The application was tested on a physical mobile device using Expo Go.

The following functionality was tested:

- Navigation between application views
- Notification read/unread behavior
- Notification-to-screen navigation using `targetView`
- Attendance calculations and validation
- SGPA/CGPA calculations
- Marks and grade updates
- Search, filtering, and sorting
- Fee challan payment state changes
- Course feedback interactions
- Empty and pending states
- Simulated academic updates
- Dashboard charts and data display
- Dynamic UI updates when application data changes



## Notification-to-Screen Flow

Notifications are data-driven using a `targetView` property.

For example, a notification can contain:

```js
{
  title: "Marks Uploaded",
  message: "New marks are available.",
  targetView: "marks"
}





