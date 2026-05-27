/**
 * Composition-root access shim for the interfaces layer.
 *
 * The interfaces layer is forbidden from importing arbitrary infrastructure
 * modules. The ONE exception is the composition root, where concrete
 * implementations are wired to the use cases. By isolating that import here,
 * the rest of the interfaces layer only ever talks to `application/` types.
 *
 * If you find yourself importing anything else from `infrastructure/`
 * inside this layer, STOP — that's a layering violation.
 */
export { container } from "../infrastructure/composition/container";
