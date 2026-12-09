Day 7 – Mobile Breakpoint Layouts
Library Management System
📌 Project Description

This project focuses on developing a responsive, mobile-first layout for a Library Management System using HTML5 and CSS3.

The main objective is to make the library website accessible and user-friendly across mobile phones, tablets, laptops, and desktop screens using CSS media queries and responsive design techniques.

🎯 Objectives
Implement mobile-first CSS layouts.
Create responsive designs using CSS media queries.
Adjust layouts for mobile, tablet, and desktop devices.
Adapt hover effects for touch-enabled devices.
Make navigation menus, book cards, and buttons touch-friendly.
Prevent horizontal scrolling and layout overflow.
Maintain clean and reusable CSS code.
🛠️ Technologies Used
HTML5
CSS3
CSS Media Queries
Responsive Web Design
📱 Responsive Breakpoints
Device	Screen Width
Mobile	Below 600px
Tablet	600px and above
Desktop	900px and above
Large Desktop	1200px and above
✨ Features
Responsive navigation bar.
Mobile-friendly hero section.
Responsive library statistics cards.
Book search interface.
Responsive book category section.
Responsive book collection cards.
Touch-friendly buttons and links.
Hover and active-state adaptations.
Keyboard focus accessibility.
Reduced-motion support.
👆 Touch Gesture and Hover Adaptations
Used @media (hover: none) to adapt hover effects for touch devices.
Added active states for buttons and navigation links.
Provided minimum touch target heights of 44px.
Added visible focus indicators for keyboard accessibility.
⚙️ Configuration Management

Application settings should be maintained separately from hardcoded application logic.

Use configuration files or environment variables for configurable settings.
Avoid storing sensitive credentials directly in source code.
Validate required configuration values.
🧪 Testing

The following checks are included in the testing plan:

Mobile layout testing.
Tablet layout testing.
Desktop layout testing.
Navigation responsiveness.
Book card responsiveness.
Horizontal overflow checking.
Touch interaction testing.
Invalid and empty input edge cases.
Accessibility and focus testing.
📂 Project Structure
text
Day-07-Mobile-Breakpoint-Layouts/
│
├── index.html
├── style.css
├── README.md
│
└── screenshots/
    ├── mobile-layout.png
    └── desktop-layout.png

📸 Screenshots
Mobile Layout

!Mobile Layout

Desktop Layout

!Desktop Layout

📝 Design Notes
Followed a mobile-first development approach.
Used CSS Grid and Flexbox for responsive layouts.
Used CSS breakpoints to adjust content for different devices.
Adapted hover interactions for touch devices.
Used consistent colors, spacing, and typography.
🚀 How to Run the Project
Download or clone this repository.
Open the Day-07-Mobile-Breakpoint-Layouts folder.
Open index.html in your web browser.
Resize the browser or use Developer Tools to test different screen sizes.
⚠️ Project Limitations

This is a frontend-only implementation using HTML and CSS. Dynamic features such as authentication, database connectivity, book borrowing, and functional search require JavaScript and backend integration.

✅ Project Status

Day 7 – Mobile Breakpoint Layouts: Completed

Developed as part of the Library Management System project.
