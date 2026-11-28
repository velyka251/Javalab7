export function renderEntityForm(container, { title, fields, initialValues = {}, onSubmit, onCancel }) {
    const card = document.createElement("div");
    card.className = "form-card";

    const heading = document.createElement("h3");
    heading.textContent = title;
    card.append(heading);

    const form = document.createElement("form");
    const grid = document.createElement("div");
    grid.className = "form-grid";

    const inputs = {};

    for (const field of fields) {
        const group = document.createElement("div");
        group.className = "form-group";

        const label = document.createElement("label");
        label.textContent = field.label;

        let control;
        if (field.type === "select") {
            control = document.createElement("select");
            for (const opt of field.options || []) {
                const optionEl = document.createElement("option");
                optionEl.value = opt.value;
                optionEl.textContent = opt.label;
                control.append(optionEl);
            }
        } else {
            control = document.createElement("input");
            control.type = field.type || "text";
            if (field.step) control.step = field.step;
        }

        control.required = field.required !== false;
        const currentVal = initialValues[field.name];
        if (currentVal !== undefined && currentVal !== null) {
            control.value = currentVal;
        } else if (field.type === "select" && field.options?.length) {
            control.value = field.options[0].value;
        }

        inputs[field.name] = control;
        group.append(label, control);
        grid.append(group);
    }

    form.append(grid);

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.className = "btn btn-success";
    submitBtn.textContent = "Зберегти";

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn btn-secondary";
    cancelBtn.style.marginLeft = "8px";
    cancelBtn.textContent = "Скасувати";
    cancelBtn.addEventListener("click", onCancel);

    form.append(submitBtn, cancelBtn);

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const result = {};
        for (const field of fields) {
            const rawVal = inputs[field.name].value;
            result[field.name] = field.parse === "number" ? Number(rawVal) : rawVal;
        }
        await onSubmit(result);
    });

    card.append(form);
    container.append(card);
}
