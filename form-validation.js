const form = document.querySelector("#contact-form");

if (form) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const messageInput = document.querySelector("#message");
  const status = document.querySelector("#form-status");
  const topicError = document.querySelector("#topic-error");
  const topicInputs = form.querySelectorAll('input[name="topic"]');

  const fields = [
    {
      input: nameInput,
      error: document.querySelector("#name-error"),
      message: "Please enter your name."
    },
    {
      input: emailInput,
      error: document.querySelector("#email-error"),
      message: "Please enter a valid email address."
    },
    {
      input: messageInput,
      error: document.querySelector("#message-error"),
      message: "Please enter a message."
    }
  ];

  function getFieldError(field) {
    const value = field.input.value.trim();

    if (!value) {
      return field.message;
    }

    if (
      field.input.type === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      return "Please enter a valid email address.";
    }

    return "";
  }

  function updateFieldError(field) {
    const errorMessage = getFieldError(field);

    if (errorMessage) {
      field.input.setAttribute("aria-invalid", "true");
      field.error.textContent = errorMessage;
    } else {
      field.input.removeAttribute("aria-invalid");
      field.error.textContent = "";
    }

    return !errorMessage;
  }

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      updateFieldError(field);
      status.textContent = "";
    });
  });

  topicInputs.forEach((topicInput) => {
    topicInput.addEventListener("change", () => {
      topicError.textContent = "";
      status.textContent = "";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalidField = null;
    let isValid = true;

    fields.forEach((field) => {
      if (!updateFieldError(field)) {
        isValid = false;

        if (!firstInvalidField) {
          firstInvalidField = field.input;
        }
      }
    });

    const selectedTopic = form.querySelector('input[name="topic"]:checked');

    if (!selectedTopic) {
      topicError.textContent = "Please select a topic.";
      isValid = false;

      if (!firstInvalidField) {
        firstInvalidField = topicInputs[0];
      }
    } else {
      topicError.textContent = "";
    }

    if (!isValid) {
      status.textContent = "Please correct the errors in the form.";
      firstInvalidField.focus();
      return;
    }

    status.textContent =
      "Your form passed validation. This demonstration does not send or store messages.";
    form.reset();
  });
}
