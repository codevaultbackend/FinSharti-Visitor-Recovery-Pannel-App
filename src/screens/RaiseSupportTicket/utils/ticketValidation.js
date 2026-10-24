export const validateTicket = ({ category, subject, description }) => {
  const errors = {};

  if (!category) {
    errors.category = "Please select a category.";
  }

  if (!subject.trim()) {
    errors.subject = "Please enter a subject.";
  } else if (subject.trim().length < 3) {
    errors.subject = "Subject must contain at least 3 characters.";
  }

  if (!description.trim()) {
    errors.description = "Please enter a description.";
  } else if (description.trim().length < 10) {
    errors.description = "Description must contain at least 10 characters.";
  }

  return errors;
};
