import { renderRoute } from "./router.js";
import { equipmentApi, materialApi, specApi } from "./api.js";

export const state = {
    equipment: { items: [], status: "idle", error: null, editingId: null, formOpen: false },
    materials: { items: [], status: "idle", error: null, editingId: null, formOpen: false },
    specifications: { items: [], status: "idle", error: null, editingId: null, formOpen: false },
};

// --- Обладнання ---
export async function loadEquipment() {
    state.equipment.status = "loading";
    renderRoute();
    try {
        state.equipment.items = await equipmentApi.readAll();
        state.equipment.status = "success";
        state.equipment.error = null;
    } catch (error) {
        state.equipment.status = "error";
        state.equipment.error = error.message;
    }
    renderRoute();
}

export function openEquipmentForm(id = null) {
    state.equipment.editingId = id;
    state.equipment.formOpen = true;
    renderRoute();
}

export function closeEquipmentForm() {
    state.equipment.editingId = null;
    state.equipment.formOpen = false;
    renderRoute();
}

export async function createEquipment(data) {
    await equipmentApi.create(data);
    state.equipment.editingId = null;
    state.equipment.formOpen = false;
    await loadEquipment();
}

export async function updateEquipment(id, data) {
    await equipmentApi.update(id, data);
    state.equipment.editingId = null;
    state.equipment.formOpen = false;
    await loadEquipment();
    if (state.specifications.status === "success") {
        renderRoute();
    }
}

export async function deleteEquipment(id) {
    await equipmentApi.delete(id);
    await loadEquipment();
}

// --- Матеріали ---
export async function loadMaterials() {
    state.materials.status = "loading";
    renderRoute();
    try {
        state.materials.items = await materialApi.readAll();
        state.materials.status = "success";
        state.materials.error = null;
    } catch (error) {
        state.materials.status = "error";
        state.materials.error = error.message;
    }
    renderRoute();
}

export function openMaterialForm(id = null) {
    state.materials.editingId = id;
    state.materials.formOpen = true;
    renderRoute();
}

export function closeMaterialForm() {
    state.materials.editingId = null;
    state.materials.formOpen = false;
    renderRoute();
}

export async function createMaterial(data) {
    await materialApi.create(data);
    state.materials.editingId = null;
    state.materials.formOpen = false;
    await loadMaterials();
}

export async function updateMaterial(id, data) {
    await materialApi.update(id, data);
    state.materials.editingId = null;
    state.materials.formOpen = false;
    await loadMaterials();
    if (state.specifications.status === "success") {
        renderRoute();
    }
}

export async function deleteMaterial(id) {
    await materialApi.delete(id);
    await loadMaterials();
}

// --- Специфікації виробів ---
export async function loadSpecifications() {
    state.specifications.status = "loading";
    renderRoute();
    try {
        if (state.equipment.status === "idle") {
            state.equipment.items = await equipmentApi.readAll();
            state.equipment.status = "success";
        }
        if (state.materials.status === "idle") {
            state.materials.items = await materialApi.readAll();
            state.materials.status = "success";
        }
        state.specifications.items = await specApi.readAll();
        state.specifications.status = "success";
        state.specifications.error = null;
    } catch (error) {
        state.specifications.status = "error";
        state.specifications.error = error.message;
    }
    renderRoute();
}

export function openSpecForm(id = null) {
    state.specifications.editingId = id;
    state.specifications.formOpen = true;
    renderRoute();
}

export function closeSpecForm() {
    state.specifications.editingId = null;
    state.specifications.formOpen = false;
    renderRoute();
}

export async function createSpecification(data) {
    await specApi.create(data);
    state.specifications.editingId = null;
    state.specifications.formOpen = false;
    await loadSpecifications();
}

export async function updateSpecification(id, data) {
    await specApi.update(id, data);
    state.specifications.editingId = null;
    state.specifications.formOpen = false;
    await loadSpecifications();
}

export async function deleteSpecification(id) {
    await specApi.delete(id);
    await loadSpecifications();
}
