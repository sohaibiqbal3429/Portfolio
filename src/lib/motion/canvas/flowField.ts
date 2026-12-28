import { flowAngle } from '../noise';
import { seeded } from '../math';
import { strokeLine } from './context';

export type FlowAgent = {
  x: number;
  y: number;
  px: number;
  py: number;
  speed: number;
};

export function spawnFlowAgents(count: number, width: number, height: number, seed = 7): FlowAgent[] {
  const random = seeded(seed);
  return Array.from({ length: count }, () => {
    const x = random() * width;
    const y = random() * height;
    return { x, y, px: x, py: y, speed: 0.6 + random() * 1.1 };
  });
}

export function stepFlowAgents(
  agents: FlowAgent[],
  width: number,
  height: number,
  time: number
): void {
  for (const agent of agents) {
    agent.px = agent.x;
    agent.py = agent.y;
    const angle = flowAngle(agent.x * 0.0035, agent.y * 0.0035, time);
    agent.x += Math.cos(angle) * agent.speed;
    agent.y += Math.sin(angle) * agent.speed;
    if (agent.x < 0 || agent.x > width || agent.y < 0 || agent.y > height) {
      agent.x = Math.random() * width;
      agent.y = Math.random() * height;
      agent.px = agent.x;
      agent.py = agent.y;
    }
  }
}

export function drawFlowAgents(
  context: CanvasRenderingContext2D,
  agents: FlowAgent[],
  color = 'rgba(31,143,116,0.18)'
): void {
  for (const agent of agents) {
    strokeLine(context, agent.px, agent.py, agent.x, agent.y, color, 1.1);
  }
}

export function fadeTrails(context: CanvasRenderingContext2D, width: number, height: number, alpha = 0.08): void {
  context.fillStyle = `rgba(243,246,244,${alpha})`;
  context.fillRect(0, 0, width, height);
}
