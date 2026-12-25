const inquiryForm = document.querySelector('#project-form');
const recipient = inquiryForm.dataset.email;
const submitButton = inquiryForm.querySelector('button[type="submit"]');
const statusMessage = document.querySelector('#inquiry-status');
const requestedType = new URLSearchParams(window.location.search).get('service');
const phoneField = inquiryForm.elements.namedItem('phone');
const postalCodeField = inquiryForm.elements.namedItem('postalCode');
let previousPhoneDigits = '';

postalCodeField.addEventListener('input', () => {
  const digits = postalCodeField.value.replace(/\D/g, '').slice(0, 5);
  if (digits !== postalCodeField.value) postalCodeField.value = digits;
});

phoneField.addEventListener('input', (event) => {
  const raw = phoneField.value;
  const caret = phoneField.selectionStart ?? raw.length;
  let digits = raw.replace(/\D/g, '').slice(0, 10);
  let digitsBeforeCaret = Math.min(raw.slice(0, caret).replace(/\D/g, '').length, digits.length);

  // Backspacing over a separator should remove the preceding digit.
  if (event.inputType === 'deleteContentBackward' && digits === previousPhoneDigits && digitsBeforeCaret > 0) {
    digits = digits.slice(0, digitsBeforeCaret - 1) + digits.slice(digitsBeforeCaret);
    digitsBeforeCaret -= 1;
  }

  let formatted = digits ? '(' + digits.slice(0, 3) : '';
  if (digits.length >= 3) formatted += ') ' + digits.slice(3, 6);
  if (digits.length >= 6) formatted += '-' + digits.slice(6);

  phoneField.value = formatted;
  previousPhoneDigits = digits;

  let position = 0;
  let seenDigits = 0;
  while (position < formatted.length && seenDigits < digitsBeforeCaret) {
    if (/\d/.test(formatted[position])) seenDigits += 1;
    position += 1;
  }
  while (position < formatted.length && /\D/.test(formatted[position])) position += 1;
  phoneField.setSelectionRange(position, position);
});

for (const interest of inquiryForm.querySelectorAll('[name="type"]')) {
  if (interest.value === requestedType) interest.checked = true;
}

const treehouseInterest = inquiryForm.querySelector('[name="type"][value="Treehouse"]');
const packageField = document.querySelector('#treehouse-package-field');
const packageSelect = inquiryForm.elements.namedItem('treehousePackage');

function updatePackageField() {
  packageField.hidden = !treehouseInterest.checked;
  packageSelect.disabled = !treehouseInterest.checked;
}

treehouseInterest.addEventListener('change', updatePackageField);
updatePackageField();

submitButton.disabled = !recipient;

inquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(inquiryForm);
  const subject = 'Canopy Treehouses project inquiry';
  const body = [
    `Name: ${fields.get('givenName')} ${fields.get('familyName')}`,
    `Email: ${fields.get('email')}`,
    `Phone: ${fields.get('phone') || '—'}`,
    `Company: ${fields.get('company') || '—'}`,
    `Job title: ${fields.get('jobTitle') || '—'}`,
    `Project location: ${[fields.get('location'), fields.get('postalCode')].filter(Boolean).join(' · ')}`,
    `Project interests: ${fields.getAll('type').join(', ') || 'Undecided'}`,
    ...(fields.get('treehousePackage') ? [`Treehouse package: ${fields.get('treehousePackage')}`] : []),
    `Budget range: ${fields.get('budget') || 'Undecided'}`,
    `Timeline: ${fields.get('timeline') || 'Undecided'}`,
    '',
    fields.get('details'),
  ].join('\r\n');

  statusMessage.textContent = 'Review and send the draft in your email app.';
  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
