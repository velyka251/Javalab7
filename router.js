import { renderEquipment } from "./views/equipment.js";
import { renderMaterials } from "./views/materials.js";
import { renderSpecifications } from "./views/specifications.js";
import { state, loadEquipment, loadMaterials, loadSpecifications } from "./state.js";

const routes = {
    "#/equipment": { render: renderEquipment, load: loadEquipment, key: "equipment" },
    "#/materials": { render: renderMaterials, load: loadMaterials, key: "materials" },
    "#/specifications": { render: renderSpecifications, load: loadSpecifications, key: "specifications" },
};

export function renderRoute() {
    const hash = window.location.hash || "#/equipment";
    const route = routes[hash] || routes["#/equipment"];

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.hash === hash);
    });

    route.render();

    if (state[route.key].status === "idle") {
        route.load();
    }
}
