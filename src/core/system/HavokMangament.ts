import { AbstractMesh, HavokPlugin, PhysicsAggregate, PhysicsAggregateParameters, PhysicsShapeType, Scene, Vector3 } from "@babylonjs/core";
import HavokPhysics from "@babylonjs/havok";

export class HavokPhysicsManager {
    private _hkPlugin?: HavokPlugin;
    private _scene: Scene;

    constructor(scene: Scene) {
        this._scene = scene;
    }

    public async initialize(): Promise<boolean> {
        try {
            const havokInstance = await HavokPhysics();
            this._hkPlugin = new HavokPlugin(true, havokInstance);

            this._scene.enablePhysics(
                new Vector3(0, -9.81, 0),
                this._hkPlugin
            );

            return this._scene.isPhysicsEnabled();
        } catch (error) {
            console.error(`Physics Setup Error: ${error}`);
            return false;
        }
    }
    
    /**
     * Apply physics to a mesh using PhysicsAggregate
     */
    public applyPhysics(
        mesh: AbstractMesh,
        shape: PhysicsShapeType = PhysicsShapeType.BOX,
        options: Partial<PhysicsAggregateParameters> = {}
    ): PhysicsAggregate | undefined {
        if (!this._hkPlugin) {
            console.warn("Physics not initialized. Call initialize() first.");
            return;
        }

        // Ensure required fields have defaults
        const params: PhysicsAggregateParameters = {
            mass: options.mass ?? 0,          // default: static
            restitution: options.restitution ?? 0.2,
            friction: options.friction ?? 0.5
        };

        return new PhysicsAggregate(mesh, shape, params, this._scene);
    }

    public dispose(): void {
        if (this._scene.isPhysicsEnabled()) {
            this._scene.disablePhysicsEngine();
        }
        this._hkPlugin = undefined;
    }
}
