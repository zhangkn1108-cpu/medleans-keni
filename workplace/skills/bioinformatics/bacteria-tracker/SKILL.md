---
name: bacteria-tracker
description: Use when needing to track and count bacteria in video files. Outputs a JSON file with bacterial positions over time.
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [bioinformatics, video-tracking, bacteria, mcp, microscopy]
    related_skills: [mcp]
---

# Bacteria Tracker MCP Tool

## Overview

The `bacteria-tracker` MCP tool performs automated tracking and counting of bacteria in microscopy videos. It processes the input video and outputs a JSON file containing the positions of detected bacteria over time.

This tool is particularly useful for:
- Bacterial motility analysis
- Colony growth monitoring
- Single-cell tracking studies
- Population dynamics research

## When to Use

- You have microscopy videos of bacterial cultures that need automated tracking
- You need to count bacteria and record their positions over time
- You want to analyze bacterial movement patterns
- You need structured output (JSON) for downstream analysis

## Prerequisites

1. **MCP Server Configuration**: The tool should be configured in `~/.hermes/config.yaml`:
   ```yaml
   mcp_servers:
     bacteria-tracker:
       command: /home/WanyingTan/anaconda3/envs/mcp_env/bin/python
       args:
       - /home/WanyingTan/SR-TOD/tools/mcp_bridge.py
   ```

2. **Input Video Requirements**:
   - Video format: Common formats (MP4, AVI, etc.)
   - Content: Microscopy footage of bacteria
   - Quality: Sufficient contrast between bacteria and background

## Usage Flow

### 1. Prepare Video Path
Ensure your video file is accessible and note its absolute path:
```
/path/to/your/bacteria_video.mp4
```

### 2. Invoke the MCP Tool
When prompted, provide:
- **Video Path**: The full path to your microscopy video file

The tool will:
1. Load the video
2. Detect and track bacteria across frames
3. Count bacteria in each frame
4. Output position data to a JSON file



## Common Pitfalls

1. **Wrong Video Path**: Always provide the absolute path to the video file. Relative paths may not work depending on the MCP server configuration.

2. **Poor Video Quality**: Low contrast or out-of-focus videos may result in poor tracking accuracy. Ensure good microscopy imaging conditions.

3. **High Density**: If bacteria are too densely packed, tracking individual cells may fail. Consider diluting samples if possible.

4. **Missing MCP Server**: If the tool is not available, check that:
   - The MCP server is properly configured in `config.yaml`
   - The conda environment exists at the specified path
   - The mcp_bridge.py script exists and is executable

5. **Large Videos**: Very long or high-resolution videos may take significant time to process. Consider splitting into shorter segments if needed.

## Verification Checklist

- [ ] Video file exists at the specified path
- [ ] Video format is supported
- [ ] MCP server `bacteria-tracker` is configured in `~/.hermes/config.yaml`
- [ ] Output JSON file is generated successfully
- [ ] JSON contains expected fields (frames, positions, metadata)
- [ ] Bacteria count in output is reasonable for your sample

## Related Tools

- **vision**: Built-in computer vision toolset for general image/video analysis
- **terminal**: For running Python scripts to analyze the JSON output
- **file**: For reading and manipulating the output JSON files
