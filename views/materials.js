import {
    state,
    openMaterialForm,
    closeMaterialForm,
    createMaterial,
    updateMaterial,
    deleteMaterial,
} from "../state.js";
import { renderTable } from "../components/table.js";
import { renderEntityForm } from "../components/form.js";

export function renderMaterials() {
    const container = document.querySelector("#app");
    const { items, status, error, editingId, formOpen } = state.materials;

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
    heading.textContent = "Матеріали";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary";
    addBtn.textContent = "+ Додати матеріал";
    addBtn.addEventListener("click", () => openMaterialForm(null));

    toolbar.append(heading, addBtn);
    container.append(toolbar);

    if (formOpen) {
        const currentItem = editingId !== null ? items.find(i => i.id === editingId) : {};
        renderEntityForm(container, {
            title: editingId !== null ? `Редагувати матеріал #${editingId}` : "Додати матеріал",
            initialValues: currentItem || {},
            fields: [
                { name: "name", label: "Назва", type: "text" },
                { name: "type", label: "Тип", type: "text" },
                { name: "price", label: "Ціна за одиницю (грн)", type: "number", step: "0.01", parse: "number" },
                { name: "unit", label: "Одиниця вимірювання", type: "text" },
            ],
            onSubmit: async (data) => {
                if (editingId !== null) {
                    await updateMaterial(editingId, data);
                } else {
                    await createMaterial(data);
                }
            },
            onCancel: closeMaterialForm,
        });
    }

    renderTable(
        container,
        items,
        [
            { key: "id", label: "ID" },
            { key: "name", label: "Назва" },
            { key: "type", label: "Тип" },
            { key: "price", label: "Ціна за одиницю" },
            { key: "unit", label: "Од. вимірювання" },
        ],
        {
            onEdit: (id) => openMaterialForm(id),
            onDelete: (id) => deleteMaterial(id),
        }
    );
}
