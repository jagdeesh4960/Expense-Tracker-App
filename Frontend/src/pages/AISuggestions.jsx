import { Card, Container } from "react-bootstrap";
import { HourglassSplit, Stars } from "react-bootstrap-icons";

const AISuggestions = () => {
  return (
    <Container className="mt-4 text-center">
      <h2 className="mb-4 text-warning">AI Suggestions</h2>
      <Card className="p-5 shadow-sm border-0">
        <Stars size={40} className="text-info mb-3" />
        <h4 className="fw-bold">Exciting Feature Coming Soon </h4>
        <p className="text-muted">
          Our smart AI will soon start giving you <strong>personalized money-saving tips</strong> 
          and <strong>smart insights</strong> to manage your expenses better.
        </p>
        <div className="d-flex justify-content-center align-items-center mt-3">
          <HourglassSplit size={25} className="me-2 text-warning" />
          <span className="text-secondary">Stay tuned, it’s worth the wait!</span>
        </div>
      </Card>
    </Container>
  );
};

export default AISuggestions;
