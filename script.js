function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + '-error');
    input.classList.add('error');
    errorEl.textContent = message;
}

function clearErrors() {
    document.querySelectorAll('input').forEach(input => input.classList.remove('error'));
    document.querySelectorAll('.error-message').forEach(error => error.textContent = '');
    document.getElementById('years').textContent = '--';
    document.getElementById('months').textContent = '--';
    document.getElementById('days').textContent = '--';
}

function calculateAge() {
    clearErrors();

    const day = parseInt(document.getElementById('day').value);
    const month = parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);

    if (isNaN(day) || isNaN(month) || isNaN(year)) {
        if (isNaN(day)) showError('day', 'Este campo é obrigatório');
        if (isNaN(month)) showError('month', 'Este campo é obrigatório');
        if (isNaN(year)) showError('year', 'Este campo é obrigatório');
        return;
    }

    if (day < 1 || day > 31) {
        showError('day', 'Precisa ser um dia válido');
        return;
    }
    if (month < 1 || month > 12) {
        showError('month', 'Precisa ser um mês válido');
        return;
    }
    if (year > 2024 || year < 1900) {  
        showError('year', 'Ano deve ser entre 1900 e 2024');
        return;
    }

    const birthDate = new Date(year, month - 1, day);
    if (birthDate.getFullYear() !== year || birthDate.getMonth() !== month - 1 || birthDate.getDate() !== day) {
        showError('day', 'Deve ser uma data válida');
        return;
    }

    const today = new Date(2026, 2, 17); 
    if (birthDate > today) {
        showError('year', 'Data no futuro não permitida');
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let testDate = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (testDate > today) {
        years--;
    }


    let months = today.getMonth() - birthDate.getMonth();
    if (months < 0) {
        months += 12;
        years--;  
    }
    
    let days = today.getDate() - birthDate.getDate();
    if (days < 0) {
        const lastDayPrevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days = lastDayPrevMonth + days;
        months--;
        if (months < 0) {
            months += 12;
            years--;
        }
    }

    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;

    // ✅ DETECTAR ANIVERSÁRIO
    const isBirthday = today.getDate() === birthDate.getDate() && 
                    today.getMonth() === birthDate.getMonth();

    if (isBirthday) {
        document.querySelector('.result-display').classList.add('is-birthday');
    } else {
        document.querySelector('.result-display').classList.remove('is-birthday');
    }

    // Cálculo normal continua igual...
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
}
