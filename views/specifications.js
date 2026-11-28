import {
    state,
    openSpecForm,
    closeSpecForm,
    createSpecification,
    updateSpecification,
    deleteSpecification,
} from "../state.js";
import { renderTable } from "../components/table.js";
import { renderEntityForm } from "../components/form.js";

export function renderSpecifications() {
    const container = document.querySelector("#app");
    const { items, status, error, editingId, formOpen } = state.specifications;

    if (status === "loading") {
        container.innerHTML = "<p>Завантаження...</p>";
        return;
    }
    if (status === "error") {
        container.innerHTML = `<p>Помилка: ${error}</p>`;
        return;
    }

    container.innerHTML = "";

    const toolbar = document.createElement("div");
    toolbar.className = "toolbar";

    const heading = document.createElement("h2");
    heading.textContent = "Специфікації виробів";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary";
    addBtn.textContent = "+ Додати специфікацію";
    addBtn.addEventListener("click", () => openSpecForm(null));

    toolbar.append(heading, addBtn);
    container.append(toolbar);

    const equipmentOptions = state.equipment.items.map(eq => ({
        value: eq.id,
        label: `${eq.name} (${eq.inventoryNumber})`,
    }));

    const materialOptions = state.materials.items.map(mat => ({
        value: mat.id,
        label: `${mat.name} (${mat.type})`,
    }));

    if (formOpen) {
        const currentItem = editingId !== null ? items.find(i => i.id === editingId) : {};
        renderEntityForm(container, {
            title: editingId !== null ? `Редагувати специфікацію #${editingId}` : "Додати специфікацію",
            initialValues: currentItem || {},
            fields: [
                { name: "equipmentId", label: "Обладнання", type: "select", options: equipmentOptions, parse: "number" },
                { name: "materialId", label: "Матеріал", type: "select", options: materialOptions, parse: "number" },
                { name: "name", label: "Назва виробу", type: "text" },
                { name: "quantity", label: "Кількість", type: "number", step: "0.01", parse: "number" },
                { name: "unit", label: "Одиниця вимірювання", type: "text" },
                { name: "productionDuration", label: "Тривалість виробництва", type: "text" },
                { name: "alternative", label: "Альтернатива", type: "text" },
                { name: "specDate", label: "Дата специфікації", type: "date" },
            ],
            onSubmit: async (data) => {
                if (editingId !== null) {
                    await updateSpecification(editingId, data);
                } else {
                    await createSpecification(data);
                }
            },
            onCancel: closeSpecForm,
        });
    }

    renderTable(
        container,
        items,
        [
            { key: "id", label: "ID" },
            {
                key: "equipmentId",
                label: "Обладнання",
                render: (row) => {
                    const found = state.equipment.items.find(eq => eq.id === row.equipmentId);
                    return found ? found.name : `ID #${row.equipmentId}`;
                },
            },
            {
                key: "materialId",
                label: "Матеріал",
                render: (row) => {
                    const found = state.materials.items.find(m => m.id === row.materialId);
                    return found ? found.name : `ID #${row.materialId}`;
                },
            },
            { key: "name", label: "Назва виробу" },
            { key: "quantity", label: "Кількість" },
            { key: "unit", label: "Од. вимірювання" },
            { key: "productionDuration", label: "Тривалість" },
            { key: "alternative", label: "Альтернатива" },
            { key: "specDate", label: "Дата" },
        ],
        {
            onEdit: (id) => openSpecForm(id),
            onDelete: (id) => deleteSpecification(id),
        }
    );
}
