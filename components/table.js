export function renderTable(container, items, columns, { onEdit, onDelete }) {
    const table = document.createElement("table");

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");

    columns.forEach(col => {
        const th = document.createElement("th");
        th.textContent = col.label;
        headRow.append(th);
    });

    const actionsTh = document.createElement("th");
    actionsTh.textContent = "Дії";
    headRow.append(actionsTh);
    thead.append(headRow);
    table.append(thead);

    const tbody = document.createElement("tbody");

    for (const item of items) {
        const tr = document.createElement("tr");

        columns.forEach(col => {
            const td = document.createElement("td");
            const val = typeof col.render === "function" ? col.render(item) : item[col.key];
            td.textContent = val ?? "";
            tr.append(td);
        });

        const actionsTd = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-warning";
        editBtn.textContent = "Редагувати";
        editBtn.addEventListener("click", () => onEdit(item.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn btn-danger";
        deleteBtn.textContent = "Видалити";
        deleteBtn.addEventListener("click", () => {
            if (confirm("Видалити цей запис?")) {
                onDelete(item.id);
            }
        });

        actionsTd.append(editBtn, deleteBtn);
        tr.append(actionsTd);
        tbody.append(tr);
    }

    table.append(tbody);
    container.append(table);
}
