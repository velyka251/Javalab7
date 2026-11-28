import {
    state,
    openEquipmentForm,
    closeEquipmentForm,
    createEquipment,
    updateEquipment,
    deleteEquipment,
} from "../state.js";
import { renderTable } from "../components/table.js";
import { renderEntityForm } from "../components/form.js";

export function renderEquipment() {
    const container = document.querySelector("#app");
    const { items, status, error, editingId, formOpen } = state.equipment;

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
    heading.textContent = "Обладнання";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary";
    addBtn.textContent = "+ Додати обладнання";
    addBtn.addEventListener("click", () => openEquipmentForm(null));

    toolbar.append(heading, addBtn);
    container.append(toolbar);

    if (formOpen) {
        const currentItem = editingId !== null ? items.find(i => i.id === editingId) : {};
        renderEntityForm(container, {
            title: editingId !== null ? `Редагувати обладнання #${editingId}` : "Додати обладнання",
            initialValues: currentItem || {},
            fields: [
                { name: "name", label: "Назва", type: "text" },
                { name: "inventoryNumber", label: "Інвентарний номер", type: "text" },
                { name: "serviceLife", label: "Термін експлуатації", type: "text" },
                { name: "startDate", label: "Початок експлуатації", type: "date" },
                { name: "manufacturer", label: "Виробник", type: "text" },
            ],
            onSubmit: async (data) => {
                if (editingId !== null) {
                    await updateEquipment(editingId, data);
                } else {
                    await createEquipment(data);
                }
            },
            onCancel: closeEquipmentForm,
        });
    }

    renderTable(
        container,
        items,
        [
            { key: "id", label: "ID" },
            { key: "name", label: "Назва" },
            { key: "inventoryNumber", label: "Інвентарний №" },
            { key: "serviceLife", label: "Термін експлуатації" },
            { key: "startDate", label: "Початок експлуатації" },
            { key: "manufacturer", label: "Виробник" },
        ],
        {
            onEdit: (id) => openEquipmentForm(id),
            onDelete: (id) => deleteEquipment(id),
        }
    );
}
