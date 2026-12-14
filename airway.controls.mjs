const YAW_LIMIT=Math.PI*.85;
const PITCH_LIMIT=Math.PI*.32;

/** Clamp relative scope look offsets to a bounded range. */
export function clampLook(yaw,pitch){
 if(!Number.isFinite(yaw)||!Number.isFinite(pitch))throw new TypeError("Look angles must be finite numbers.");
 return {
  yaw:Math.max(-YAW_LIMIT,Math.min(YAW_LIMIT,yaw)),
  pitch:Math.max(-PITCH_LIMIT,Math.min(PITCH_LIMIT,pitch))
 };
}

/** Frame-rate independent exponential easing for the scope orientation. */
export function dampLook(current,target,deltaSeconds,smoothing=10){
 const values=[current?.yaw,current?.pitch,target?.yaw,target?.pitch,deltaSeconds,smoothing];
 if(!values.every(Number.isFinite))throw new TypeError("Look state, delta time and smoothing must be finite.");
 if(deltaSeconds<0||smoothing<=0)throw new RangeError("Delta time must be non-negative and smoothing must be positive.");
 const alpha=1-Math.exp(-smoothing*deltaSeconds);
 return {
  yaw:current.yaw+(target.yaw-current.yaw)*alpha,
  pitch:current.pitch+(target.pitch-current.pitch)*alpha
 };
}
