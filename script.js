document.addEventListener('DOMContentLoaded', () => {
    console.log('Application de statistiques initialisée.');

    const form = document.getElementById('statForm');
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby3QX2dBksZ-XTcVcLeazTSTpEFHA7HCmOpDxCbZ5OcckKWYB1jmZxB63LJa3AaYBTyKQ/exec';

    // --- SECTION 2: PARTICIPANTS ---
    const calculateParticipantTotals = () => {
        let grandTotalM = 0;
        let grandTotalF = 0;
        
        const participantRows = document.querySelectorAll('#participants .table-row');
        participantRows.forEach(row => {
            const maleInput = row.querySelector('.male-input');
            const femaleInput = row.querySelector('.female-input');
            const rowTotalInput = row.querySelector('.row-total');

            const maleValue = parseInt(maleInput.value) || 0;
            const femaleValue = parseInt(femaleInput.value) || 0;

            rowTotalInput.value = maleValue + femaleValue;

            grandTotalM += maleValue;
            grandTotalF += femaleValue;
        });

        document.getElementById('grand-total').value = grandTotalM + grandTotalF;
    };

    // --- SECTION 3: RÉPARTITION PAR ÂGE ---
    const ageGridContainer = document.querySelector('.age-grid-container');
    const generateAgeGrid = () => {
        ageGridContainer.innerHTML = ''; // Vider la grille avant de la générer
        for (let age = 6; age <= 14; age++) {
            const card = document.createElement('div');
            card.className = 'age-card';
            card.dataset.age = age;
            card.innerHTML = `
                <div class="age-label">${age} ans</div>
                <div class="form-group">
                    <label for="age-${age}-garcons">Garçons</label>
                    <input type="number" id="age-${age}-garcons" name="age-${age}-garcons" class="garcons-input" min="0" placeholder="0" required>
                </div>
                <div class="form-group">
                    <label for="age-${age}-filles">Filles</label>
                    <input type="number" id="age-${age}-filles" name="age-${age}-filles" class="filles-input" min="0" placeholder="0" required>
                </div>
                <div class="form-group">
                    <label>Total</label>
                    <input type="number" class="row-total" readonly>
                </div>
            `;
            ageGridContainer.appendChild(card);
        }
    };

    const calculateAgeTotals = () => {
        let totalGarcons = 0;
        let totalFilles = 0;
        const ageCards = ageGridContainer.querySelectorAll('.age-card');

        ageCards.forEach(card => {
            const garconsInput = card.querySelector('.garcons-input');
            const fillesInput = card.querySelector('.filles-input');
            const rowTotalInput = card.querySelector('.row-total');

            const garconsValue = parseInt(garconsInput.value) || 0;
            const fillesValue = parseInt(fillesInput.value) || 0;

            rowTotalInput.value = garconsValue + fillesValue;

            totalGarcons += garconsValue;
            totalFilles += fillesValue;
        });

        document.getElementById('age-total-general').value = totalGarcons + totalFilles;
    };

    // --- SECTIONS 4 & 5: PERSONNEL ---
    const staffRoles = {
        pedagogical: ['Directeur', 'Directeur stagiaire', 'Conseiller', 'Économe', 'Santé', 'Moniteurs diplômés', 'Moniteurs stagiaires', 'Pédagogie', 'Autres'],
        technical: ['Cuisinière', 'Plonge', 'Manœuvre', 'Chauffeur liaison', 'Lingère', 'Animation', 'Reportage', 'Œuvre', 'Autres']
    };

    const generateStaffGrids = () => {
        const staffContainers = document.querySelectorAll('.staff-grid-container');
        staffContainers.forEach(container => {
            container.innerHTML = ''; // Vider le conteneur
            const type = container.dataset.staffType;
            const roles = staffRoles[type];
            roles.forEach(role => {
                const roleId = role.toLowerCase().replace(/[^a-z0-9]/g, '-');
                const card = document.createElement('div');
                card.className = 'staff-card';
                card.innerHTML = `
                    <div class="staff-label">${role}</div>
                    <div class="form-group">
                        <label for="${type}-${roleId}-hommes">Hommes</label>
                        <input type="number" id="${type}-${roleId}-hommes" name="${type}-${roleId}-hommes" class="hommes-input" min="0" placeholder="0" required>
                    </div>
                    <div class="form-group">
                        <label for="${type}-${roleId}-femmes">Femmes</label>
                        <input type="number" id="${type}-${roleId}-femmes" name="${type}-${roleId}-femmes" class="femmes-input" min="0" placeholder="0" required>
                    </div>
                    <div class="form-group">
                        <label for="${type}-${roleId}-total">Total</label>
                        <input type="number" id="${type}-${roleId}-total" class="row-total" readonly>
                    </div>
                `;
                container.appendChild(card);
            });
        });
    };

    const calculateStaffTotals = () => {
        const staffContainers = document.querySelectorAll('.staff-grid-container');
        staffContainers.forEach(container => {
            const type = container.dataset.staffType;
            let totalGeneral = 0;

            const staffCards = container.querySelectorAll('.staff-card');
            staffCards.forEach(card => {
                const hommesInput = card.querySelector('.hommes-input');
                const femmesInput = card.querySelector('.femmes-input');
                const rowTotalInput = card.querySelector('.row-total');

                const hommesValue = parseInt(hommesInput.value) || 0;
                const femmesValue = parseInt(femmesInput.value) || 0;
                const rowTotal = hommesValue + femmesValue;

                rowTotalInput.value = rowTotal;
                totalGeneral += rowTotal;
            });

            // Mettre à jour le champ de total général pour la section
            document.getElementById(`${type}-total-general`).value = totalGeneral;
        });
    };

    // --- GESTION DU FORMULAIRE ET SOUMISSION ---
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const submitBtn = form.querySelector('.submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';

        const formData = new FormData(form);
        const data = {};
        for (const [key, value] of formData.entries()) {
            data[key] = value;
        }
        
        // Ajouter les totaux globaux
        data['participants_total_general'] = document.getElementById('grand-total').value;
        data['age_total_general'] = document.getElementById('age-total-general').value;
        data['pedagogical_total_general'] = document.getElementById('pedagogical-total-general').value;
        data['technical_total_general'] = document.getElementById('technical-total-general').value;

        // Ajouter les données des grilles dynamiques
        data.repartition_age = [];
        document.querySelectorAll('.age-card').forEach(card => {
            data.repartition_age.push({
                age: card.dataset.age,
                garcons: card.querySelector('.garcons-input').value,
                filles: card.querySelector('.filles-input').value
            });
        });

        data.personnel_pedagogique = [];
        document.querySelectorAll('[data-staff-type="pedagogical"] .staff-card').forEach(card => {
            data.personnel_pedagogique.push({
                role: card.querySelector('.staff-label').textContent,
                hommes: card.querySelector('.hommes-input').value,
                femmes: card.querySelector('.femmes-input').value
            });
        });

        data.personnel_technique = [];
        document.querySelectorAll('[data-staff-type="technical"] .staff-card').forEach(card => {
            data.personnel_technique.push({
                role: card.querySelector('.staff-label').textContent,
                hommes: card.querySelector('.hommes-input').value,
                femmes: card.querySelector('.femmes-input').value
            });
        });

        try {
            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            showFeedback('Fiche soumise avec succès ! Merci.', 'success');
            form.reset();
            initializeForm();
        } catch (error) {
            console.error('Erreur lors de la soumission:', error);
            showFeedback('Une erreur est survenue. Veuillez réessayer.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Soumettre la fiche';
        }
    });

    // --- GESTION DE LA MODALE ---
    const modal = document.getElementById('feedback-modal');
    const closeBtn = modal.querySelector('.close-btn');
    const feedbackMessage = document.getElementById('feedback-message');

    const showFeedback = (message, type) => {
        feedbackMessage.textContent = message;
        modal.classList.remove('success', 'error');
        modal.classList.add(type);
        modal.style.display = 'flex';
    };

    const hideFeedback = () => {
        modal.style.display = 'none';
    };

    closeBtn.addEventListener('click', hideFeedback);
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            hideFeedback();
        }
    });

    // --- ÉCOUTEURS D'ÉVÉNEMENTS ET INITIALISATION ---
    form.addEventListener('input', (event) => {
        if (event.target.type !== 'number') return;

        const parentSection = event.target.closest('section');
        if (!parentSection) return;

        switch (parentSection.id) {
            case 'participants':
                calculateParticipantTotals();
                break;
            case 'age-repartition':
                calculateAgeTotals();
                break;
            case 'pedagogical-staff':
            case 'technical-staff':
                calculateStaffTotals();
                break;
        }
    });

    const initializeForm = () => {
        generateAgeGrid();
        generateStaffGrids();
        calculateParticipantTotals();
        calculateAgeTotals();
        calculateStaffTotals();
    };

    // Lancement de l'initialisation
    initializeForm();
});
