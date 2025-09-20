// // src/pages/HowToUse.jsx
// import React, { useEffect } from "react";
// import { Container } from "react-bootstrap";

// const HowToUse = () => {
//   // Ensure page starts at exact top when opened
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       window.scrollTo({ top: 0, left: 0, behavior: "auto" });
//     }, 0); // delay ensures DOM/layout is ready
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <Container className="mt-4 mb-5">
//       <h2 className="mb-3">How to Use the Expense Tracker — Step by step</h2>

//       <ol style={{ lineHeight: 1.6 }}>
//         <li>
//           <strong>Set your Salary</strong>
//           <div className="small text-muted">
//             On the left column use the <em>Salary</em> input. Enter your monthly salary and save.
//             This enables salary-based metrics (percent used, estimated savings, and salary-exceeded
//             warnings).
//           </div>
//         </li>

//         <li className="mt-3">
//           <strong>Add an Expense</strong>
//           <div className="small text-muted">
//             Open the <em>Add Expense</em> form (left column below Salary). Fill:
//             <ul>
//               <li><strong>Title</strong> — short descriptive name (e.g. "Groceries").</li>
//               <li><strong>Amount</strong> — numeric value (₹).</li>
//               <li><strong>Category</strong> — choose a category (Food, Transport, Rent etc.).</li>
//               <li><strong>Date</strong> — when the expense happened.</li>
//             </ul>
//             Click the <em>Add</em> / <em>Save</em> button. The expense will appear in the All Expenses list
//             and the dashboard totals will update instantly.
//           </div>
//         </li>

//         <li className="mt-3">
//           <strong>Quick Dashboard Overview (Expense Summary)</strong>
//           <div className="small text-muted">
//             The right side contains the <em>Expense Summary</em> card. It shows important totals (current
//             period spending, remaining budget based on salary, and quick stats). Use it to get a fast
//             snapshot before drilling into reports.
//           </div>
//         </li>

//         <li className="mt-3">
//           <strong>Open "All Expenses"</strong>
//           <div className="small text-muted">
//             Click the <em>All Expenses</em> button (dashboard). Here you can:
//             <ul>
//               <li>View every transaction.</li>
//               <li>Edit or delete individual entries.</li>
//               <li>Search / filter if those controls are present in the page.</li>
//             </ul>
//           </div>
//         </li>

//         <li className="mt-3">
//           <strong>Visualize Your Spending</strong>
//           <div className="small text-muted">
//             Click <em>Visualize Expenses</em> to view charts and graphs. These visualizations help you
//             spot trends (monthly changes, category breakdowns). Hover over chart points to see exact
//             values where supported.
//           </div>
//         </li>

//         <li className="mt-3">
//           <strong>AI Suggestions</strong>
//           <div className="small text-muted">
//             Open <em>AI Suggestions</em> for smart tips generated from your recorded expenses. The
//             suggestions may include:
//             <ul>
//               <li>Categories where you can reduce spending.</li>
//               <li>Suggested monthly budgets.</li>
//               <li>Actionable tips (e.g., "Reduce dining out by X per month").</li>
//             </ul>
//             Use these as guidance — review and apply what fits your life.
//           </div>
//         </li>

//         <li className="mt-3">
//           <strong>Insights & Stats (New)</strong>
//           <div className="small text-muted">
//             Visit the new <em>Insights</em> page for pre-computed metrics for the current year:
//             <ul>
//               <li>Total expenses this year</li>
//               <li>Average monthly spending (only months with activity)</li>
//               <li>Highest single expense and the month with highest / lowest spending</li>
//               <li>Top & least spending categories and the top 3 categories list</li>
//               <li>How many months your spending exceeded your salary</li>
//               <li>Salary usage this month and estimated savings</li>
//             </ul>
//           </div>
//         </li>

//         <li className="mt-3">
//           <strong>Where to find the main buttons</strong>
//           <div className="small text-muted">
//             On the home dashboard:
//             <ul>
//               <li>
//                 <strong>All Expenses</strong> and <strong>Visualize Expenses</strong> appear just under
//                 the Expense Summary (to the right of the Add Expense card on larger screens).
//               </li>
//               <li>
//                 <strong>Insights</strong>, <strong>AI Suggestions</strong> and <strong>How to Use</strong>
//                 appear as full-width buttons stacked below the Add Expense area for easy access on mobile.
//               </li>
//             </ul>
//           </div>
//         </li>

//         <li className="mt-3">
//           <strong>Header / Profile Actions</strong>
//           <div className="small text-muted">
//             Use the avatar dropdown (top-right) to:
//             <ul>
//               <li>Update your display name (pencil icon).</li>
//               <li>Change your password (Update Password).</li>
//               <li>Logout.</li>
//             </ul>
//           </div>
//         </li>

//         <li className="mt-3">
//           <strong>Tips & troubleshooting</strong>
//           <div className="small text-muted">
//             <ul>
//               <li>If you can't see a button or section on small screens, scroll down — the layout stacks vertically on mobile.</li>
//               <li>The app uses a fixed header; if a page opens not at the top, click the app logo in the header to return to the home top, or simply refresh the page.</li>
//               <li>Make sure Salary is set to enable salary-related insights (percent used, estimated savings).</li>
//             </ul>
//           </div>
//         </li>

//         <li className="mt-3">
//           <strong>Privacy & Data</strong>
//           <div className="small text-muted">
//             Your expense data is stored in your account. If you plan to share the device, always logout after use.
//           </div>
//         </li>
//       </ol>

//       <hr />

//       <h5 className="mt-3">Quick keyboard / UX shortcuts</h5>
//       <ul className="small text-muted">
//         <li>Click the app name in the header to quickly return to the dashboard.</li>
//         <li>Use the browser back button to go to the last visited page inside the app.</li>
//       </ul>
//     </Container>
//   );
// };

// export default HowToUse;





// src/pages/HowToUse.jsx
import React, { useEffect } from "react";
import { Container } from "react-bootstrap";

const HowToUse = () => {
  // Ensure page starts at exact top when opened
  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, 0); // delay ensures DOM/layout is ready
    return () => clearTimeout(timer);
  }, []);

  return (
    <Container className="mt-4 mb-5 ">
      <h2 className="mb-3">How to Use the Expense Tracker — Step by step</h2>

      <ol style={{ lineHeight: 1.6 }}>
        <li>
          <strong>Set your Salary</strong>
          <div className="small text-muted">
            On the left column use the <em>Salary</em> input. Enter your monthly salary and save.
            This enables salary-based metrics (percent used, estimated savings, and salary-exceeded
            warnings).
          </div>
        </li>

        <li className="mt-3">
          <strong>Add an Expense</strong>
          <div className="small text-muted">
            Open the <em>Add Expense</em> form (left column below Salary). Fill:
            <ul>
              <li><strong>Title</strong> — short descriptive name (e.g. "Groceries").</li>
              <li><strong>Amount</strong> — numeric value (₹).</li>
              <li><strong>Category</strong> — choose a category (Food, Transport, Rent etc.).</li>
              <li><strong>Date</strong> — when the expense happened.</li>
            </ul>
            Click the <em>Add</em> / <em>Save</em> button. The expense will appear in the All Expenses list
            and the dashboard totals will update instantly.
          </div>
        </li>

        <li className="mt-3">
          <strong>Quick Dashboard Overview (Expense Summary)</strong>
          <div className="small text-muted">
            The right side contains the <em>Expense Summary</em> card. It shows important totals (current
            period spending, remaining budget based on salary, and quick stats). Use it to get a fast
            snapshot before drilling into reports.
          </div>
        </li>

        <li className="mt-3">
          <strong>Open "All Expenses"</strong>
          <div className="small text-muted">
            Click the <em>All Expenses</em> button (dashboard). Here you can:
            <ul>
              <li>View every transaction.</li>
              <li>Edit or delete individual entries.</li>
              <li>Search / filter if those controls are present in the page.</li>
            </ul>
          </div>
        </li>

        <li className="mt-3">
          <strong>Visualize Your Spending</strong>
          <div className="small text-muted">
            Click <em>Visualize Expenses</em> to view charts and graphs. These visualizations help you
            spot trends (monthly changes, category breakdowns). Hover over chart points to see exact
            values where supported.
          </div>
        </li>

        <li className="mt-3">
          <strong>AI Suggestions</strong>
          <div className="small text-muted">
            Open <em>AI Suggestions</em> for smart tips generated from your recorded expenses. The
            suggestions may include:
            <ul>
              <li>Categories where you can reduce spending.</li>
              <li>Suggested monthly budgets.</li>
              <li>Actionable tips (e.g., "Reduce dining out by X per month").</li>
            </ul>
            Use these as guidance — review and apply what fits your life.
          </div>
        </li>

        <li className="mt-3">
          <strong>Insights & Stats </strong>
          <div className="small text-muted">
            Visit the new <em>Insights</em> page for pre-computed metrics for the current year:
            <ul>
              <li>Total expenses this year</li>
              <li>Average monthly spending (only months with activity)</li>
              <li>Highest single expense and the month with highest / lowest spending</li>
              <li>Top & least spending categories and the top 3 categories list</li>
              <li>How many months your spending exceeded your salary</li>
              <li>Salary usage this month and estimated savings</li>
            </ul>
          </div>
        </li>

        {/* New feature sections */}
        <li className="mt-3">
          <strong>Recurring Expenses</strong>
          <div className="small text-muted">
            Use <em>Recurring Expenses</em> to automatically log repeated transactions like rent or subscriptions.
            Set frequency, start & end dates, and the app will add them automatically to your expense list.
          </div>
        </li>

        <li className="mt-3">
          <strong>Budget Goals </strong>
          <div className="small text-muted">
            Define monthly or category-specific budgets using <em>Budget Goals</em>. You will get notifications
            when approaching or exceeding limits.
          </div>
        </li>

        <li className="mt-3">
          <strong>Export / Download Data</strong>
          <div className="small text-muted">
            Click <em>Export</em> to download your expenses in CSV or PDF format for backup or offline analysis.
          </div>
        </li>

        <li className="mt-3">
          <strong>Notifications & Alerts </strong>
          <div className="small text-muted">
            Enable <em>Notifications</em> to get alerts for upcoming bills, salary overspend warnings, and suggested
            AI tips.
          </div>
        </li>

        <li className="mt-3">
          <strong>Where to find the main buttons</strong>
          <div className="small text-muted">
            On the home dashboard:
            <ul>
              <li>
                <strong>All Expenses</strong> and <strong>Visualize Expenses</strong> appear just under
                the Expense Summary (to the right of the Add Expense card on larger screens).
              </li>
              <li>
                <strong>Insights</strong>, <strong>AI Suggestions</strong> and <strong>How to Use</strong>
                appear as full-width buttons stacked below the Add Expense area for easy access on mobile.
              </li>
            </ul>
          </div>
        </li>

        <li className="mt-3">
          <strong>Header / Profile Actions</strong>
          <div className="small text-muted">
            Use the avatar dropdown (top-right) to:
            <ul>
              <li>Update your display name (pencil icon).</li>
              <li>Change your password (Update Password).</li>
              <li>Logout.</li>
            </ul>
          </div>
        </li>

        <li className="mt-3">
          <strong>Tips & troubleshooting</strong>
          <div className="small text-muted">
            <ul>
              <li>If you can't see a button or section on small screens, scroll down — the layout stacks vertically on mobile.</li>
              <li>The app uses a fixed header; if a page opens not at the top, click the app logo in the header to return to the home top, or simply refresh the page.</li>
              <li>Make sure Salary is set to enable salary-related insights (percent used, estimated savings).</li>
            </ul>
          </div>
        </li>

        <li className="mt-3">
          <strong>Privacy & Data</strong>
          <div className="small text-muted">
            Your expense data is stored in your account. If you plan to share the device, always logout after use.
          </div>
        </li>
      </ol>

      <hr />

      <h5 className="mt-3">Quick keyboard / UX shortcuts</h5>
      <ul className="small text-muted">
        <li>Click the app name in the header to quickly return to the dashboard.</li>
        <li>Use the browser back button to go to the last visited page inside the app.</li>
      </ul>

      <hr />

      {/* About Us Section */}
      <div className="mt-4 mb-4 p-3 text-center" style={{ fontFamily: "'Arial', sans-serif", backgroundColor: "#f8f9fa", borderRadius: "10px" }}>
        <h5>About Us</h5>
        <p className="small text-muted mb-1">
          Developer: Jagdeesh Kushwah
        </p>
        <p className="small text-muted mb-1">
          Email: jag84960@example.com
        </p>
        <p className="small text-muted">
          Expense Tracker App — track, analyze, and optimize your spending effortlessly. Works on mobile & desktop.
        </p>
      </div>
    </Container>
  );
};

export default HowToUse;
