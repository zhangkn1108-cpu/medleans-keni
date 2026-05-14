#!/usr/bin/env python3
"""
可视化细菌追踪结果
用法: python visualize_trajectories.py <tracking_results.json>
"""

import json
import sys
import matplotlib.pyplot as plt
import numpy as np

def visualize_tracking(json_path):
    with open(json_path, 'r') as f:
        data = json.load(f)
    
    fig, axes = plt.subplots(2, 2, figsize=(12, 10))
    
    # 1. 轨迹图
    ax1 = axes[0, 0]
    for frame in data['frames']:
        for pos in frame['positions']:
            ax1.scatter(pos['x'], pos['y'], c='blue', alpha=0.3, s=10)
    ax1.set_title('Bacterial Trajectories')
    ax1.set_xlabel('X position (pixels)')
    ax1.set_ylabel('Y position (pixels)')
    
    # 2. 细菌数量随时间变化
    ax2 = axes[0, 1]
    frame_ids = [f['frame_id'] for f in data['frames']]
    counts = [f['bacteria_count'] for f in data['frames']]
    ax2.plot(frame_ids, counts, 'g-', linewidth=2)
    ax2.set_title('Bacteria Count Over Time')
    ax2.set_xlabel('Frame')
    ax2.set_ylabel('Count')
    
    # 3. 速度分布（需要计算相邻帧的位移）
    ax3 = axes[1, 0]
    speeds = []
    for i in range(1, len(data['frames'])):
        prev_positions = {p['id']: (p['x'], p['y']) for p in data['frames'][i-1]['positions']}
        for pos in data['frames'][i]['positions']:
            if pos['id'] in prev_positions:
                dx = pos['x'] - prev_positions[pos['id']][0]
                dy = pos['y'] - prev_positions[pos['id']][1]
                speed = np.sqrt(dx**2 + dy**2)
                speeds.append(speed)
    
    if speeds:
        ax3.hist(speeds, bins=30, color='orange', edgecolor='black')
        ax3.set_title('Speed Distribution')
        ax3.set_xlabel('Speed (pixels/frame)')
        ax3.set_ylabel('Frequency')
    
    # 4. 统计信息
    ax4 = axes[1, 1]
    ax4.axis('off')
    stats_text = f"""
    Tracking Statistics:
    -------------------
    Total Frames: {len(data['frames'])}
    Avg Bacteria Count: {np.mean(counts):.1f}
    Max Count: {max(counts)}
    Min Count: {min(counts)}
    """
    if speeds:
        stats_text += f"""
    Avg Speed: {np.mean(speeds):.2f} px/frame
    Max Speed: {max(speeds):.2f} px/frame
    """
    ax4.text(0.1, 0.5, stats_text, fontsize=12, family='monospace')
    
    plt.tight_layout()
    output_path = json_path.replace('.json', '_visualization.png')
    plt.savefig(output_path, dpi=150)
    print(f"Visualization saved to: {output_path}")
    plt.show()

if __name__ == '__main__':
    if len(sys.argv) != 2:
        print("Usage: python visualize_trajectories.py <tracking_results.json>")
        sys.exit(1)
    
    visualize_tracking(sys.argv[1])
