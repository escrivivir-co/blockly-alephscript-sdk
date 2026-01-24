import { Injectable } from '@angular/core';
import { BlocklyProject } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class SampleProjectsService {

  createSampleProjects(): BlocklyProject[] {
    const sampleProjects: BlocklyProject[] = [
      {
        id: 'sample-hello-bot',
        name: 'Hello Bot',
        description: 'A simple bot that says hello to new users',
        status: 'inactive',
        version: '1.0.0',
        lastModified: new Date(Date.now() - 86400000), // 1 day ago
        blocks: 3,
        connections: 2,
        workspace: {
          xml: `<xml xmlns="https://developers.google.com/blockly/xml">
            <variables>
              <variable id="message">message</variable>
            </variables>
            <block type="variables_set" x="20" y="20">
              <field name="VAR" id="message">message</field>
              <value name="VALUE">
                <block type="text">
                  <field name="TEXT">Hello, welcome to AlephScript!</field>
                </block>
              </value>
              <next>
                <block type="text_print">
                  <value name="TEXT">
                    <block type="variables_get">
                      <field name="VAR" id="message">message</field>
                    </block>
                  </value>
                </block>
              </next>
            </block>
          </xml>`,
          javascript: `var message;

message = 'Hello, welcome to AlephScript!';
window.alert(message);`
        }
      },
      {
        id: 'sample-counter-bot',
        name: 'Message Counter',
        description: 'Counts messages in a channel',
        status: 'inactive',
        version: '1.0.0',
        lastModified: new Date(Date.now() - 172800000), // 2 days ago
        blocks: 8,
        connections: 5,
        workspace: {
          xml: `<xml xmlns="https://developers.google.com/blockly/xml">
            <variables>
              <variable id="count">count</variable>
            </variables>
            <block type="variables_set" x="20" y="20">
              <field name="VAR" id="count">count</field>
              <value name="VALUE">
                <block type="math_number">
                  <field name="NUM">0</field>
                </block>
              </value>
              <next>
                <block type="controls_repeat_ext">
                  <value name="TIMES">
                    <block type="math_number">
                      <field name="NUM">10</field>
                    </block>
                  </value>
                  <statement name="DO">
                    <block type="variables_set">
                      <field name="VAR" id="count">count</field>
                      <value name="VALUE">
                        <block type="math_arithmetic">
                          <field name="OP">ADD</field>
                          <value name="A">
                            <block type="variables_get">
                              <field name="VAR" id="count">count</field>
                            </block>
                          </value>
                          <value name="B">
                            <block type="math_number">
                              <field name="NUM">1</field>
                            </block>
                          </value>
                        </block>
                      </value>
                      <next>
                        <block type="text_print">
                          <value name="TEXT">
                            <block type="text_join">
                              <mutation items="2"></mutation>
                              <value name="ADD0">
                                <block type="text">
                                  <field name="TEXT">Message count: </field>
                                </block>
                              </value>
                              <value name="ADD1">
                                <block type="variables_get">
                                  <field name="VAR" id="count">count</field>
                                </block>
                              </value>
                            </block>
                          </value>
                        </block>
                      </next>
                    </block>
                  </statement>
                </block>
              </next>
            </block>
          </xml>`,
          javascript: `var count;

count = 0;
for (var count_i = 0; count_i < 10; count_i++) {
  count = count + 1;
  window.alert('Message count: ' + count);
}`
        }
      },
      {
        id: 'sample-echo-bot',
        name: 'Echo Bot',
        description: 'Repeats everything users say',
        status: 'active',
        version: '1.2.0',
        lastModified: new Date(Date.now() - 3600000), // 1 hour ago
        blocks: 5,
        connections: 3
      },
      // MCP Mesh SDK Sample Projects
      {
        id: 'mcp-dev-stack',
        name: 'MCP Dev Stack',
        description: 'Scene that launches DevOps, Prolog and AAIA servers in sequence',
        status: 'inactive',
        version: '1.0.0',
        lastModified: new Date(Date.now() - 43200000), // 12 hours ago
        blocks: 12,
        connections: 8,
        workspace: {
          xml: `<xml xmlns="https://developers.google.com/blockly/xml">
            <block type="mcp_scene" x="20" y="20">
              <field name="SCENE_NAME">Dev Stack</field>
              <field name="ON_ERROR">rollback</field>
              <statement name="STEPS">
                <block type="mcp_scene_step">
                  <field name="STEP_NAME">Launch Core</field>
                  <statement name="ACTIONS">
                    <block type="mcp_parallel">
                      <statement name="ACTIONS">
                        <block type="mcp_launch_server">
                          <field name="SERVER_ID">devops-mcp-server</field>
                          <next>
                            <block type="mcp_launch_server">
                              <field name="SERVER_ID">prolog-mcp-server</field>
                            </block>
                          </next>
                        </block>
                      </statement>
                      <next>
                        <block type="mcp_delay">
                          <field name="DURATION">3000</field>
                        </block>
                      </next>
                    </block>
                  </statement>
                  <next>
                    <block type="mcp_scene_step">
                      <field name="STEP_NAME">Health Check</field>
                      <statement name="ACTIONS">
                        <block type="mcp_health_check_all"></block>
                      </statement>
                      <next>
                        <block type="mcp_scene_step">
                          <field name="STEP_NAME">Launch AI</field>
                          <statement name="ACTIONS">
                            <block type="mcp_launch_server">
                              <field name="SERVER_ID">aaia-mcp-server</field>
                            </block>
                          </statement>
                        </block>
                      </next>
                    </block>
                  </next>
                </block>
              </statement>
            </block>
          </xml>`,
          javascript: `// Scene: Dev Stack
const scene_Dev_Stack = {
  name: 'Dev Stack',
  onError: 'rollback',
  execute: async () => {
    console.log('▶ Launch Core');
    await Promise.all([
      mcpLauncher.launchServer('devops-mcp-server'),
      mcpLauncher.launchServer('prolog-mcp-server')
    ]);
    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log('▶ Health Check');
    await mcpLauncher.healthCheckAll();
    console.log('▶ Launch AI');
    await mcpLauncher.launchServer('aaia-mcp-server');
  }
};
await scene_Dev_Stack.execute();`
        }
      },
      {
        id: 'mcp-health-monitor',
        name: 'MCP Health Monitor',
        description: 'Monitors server health with auto-restart on failure',
        status: 'inactive',
        version: '1.0.0',
        lastModified: new Date(Date.now() - 7200000), // 2 hours ago
        blocks: 10,
        connections: 6,
        workspace: {
          xml: `<xml xmlns="https://developers.google.com/blockly/xml">
            <block type="mcp_scene" x="20" y="20">
              <field name="SCENE_NAME">Health Monitor</field>
              <field name="ON_ERROR">continue</field>
              <statement name="STEPS">
                <block type="mcp_scene_step">
                  <field name="STEP_NAME">Initial Check</field>
                  <statement name="ACTIONS">
                    <block type="mcp_health_check_all"></block>
                  </statement>
                  <next>
                    <block type="mcp_scene_step">
                      <field name="STEP_NAME">Monitor</field>
                      <statement name="ACTIONS">
                        <block type="mcp_retry">
                          <field name="MAX_RETRIES">5</field>
                          <statement name="ACTION">
                            <block type="mcp_scene_condition">
                              <value name="CONDITION">
                                <block type="mcp_is_running">
                                  <field name="SERVER_ID">devops-mcp-server</field>
                                </block>
                              </value>
                              <statement name="ELSE">
                                <block type="mcp_restart_server">
                                  <field name="SERVER_ID">devops-mcp-server</field>
                                  <field name="GRACEFUL">TRUE</field>
                                </block>
                              </statement>
                            </block>
                          </statement>
                        </block>
                      </statement>
                    </block>
                  </next>
                </block>
              </statement>
            </block>
          </xml>`,
          javascript: `// Health Monitor Scene
const scene = {
  name: 'Health Monitor',
  onError: 'continue',
  execute: async () => {
    console.log('▶ Initial Check');
    await mcpLauncher.healthCheckAll();
    
    console.log('▶ Monitor');
    for (let retry = 0; retry < 5; retry++) {
      if (!await mcpLauncher.isRunning('devops-mcp-server')) {
        await mcpLauncher.restartServer('devops-mcp-server', true);
      }
    }
  }
};
await scene.execute();`
        }
      },
      {
        id: 'mcp-port-scanner',
        name: 'MCP Port Scanner',
        description: 'Scans ports and finds available ones for new servers',
        status: 'inactive',
        version: '1.0.0',
        lastModified: new Date(Date.now() - 10800000), // 3 hours ago
        blocks: 7,
        connections: 4,
        workspace: {
          xml: `<xml xmlns="https://developers.google.com/blockly/xml">
            <block type="mcp_scene" x="20" y="20">
              <field name="SCENE_NAME">Port Scanner</field>
              <field name="ON_ERROR">stop</field>
              <statement name="STEPS">
                <block type="mcp_scene_step">
                  <field name="STEP_NAME">Check Ports</field>
                  <statement name="ACTIONS">
                    <block type="mcp_check_port_details">
                      <value name="PORT">
                        <block type="mcp_server_default_port">
                          <field name="SERVER_ID">devops-mcp-server</field>
                        </block>
                      </value>
                      <field name="INCLUDE_DETAILS">TRUE</field>
                      <next>
                        <block type="mcp_find_available_port">
                          <field name="START_PORT">3100</field>
                          <field name="END_PORT">3200</field>
                        </block>
                      </next>
                    </block>
                  </statement>
                </block>
              </statement>
            </block>
          </xml>`,
          javascript: `// Port Scanner Scene
const scene = {
  name: 'Port Scanner',
  onError: 'stop',
  execute: async () => {
    console.log('▶ Check Ports');
    await mcpLauncher.checkPort(3003, true); // DevOps
    const availablePort = await mcpLauncher.findAvailablePort(3100, 3200);
    console.info('First available port:', availablePort);
  }
};
await scene.execute();`
        }
      }
    ];

    return sampleProjects;
  }

  initializeSampleProjects(): void {
    const existingProjects = localStorage.getItem('blockly-projects');
    if (!existingProjects) {
      const sampleProjects = this.createSampleProjects();
      localStorage.setItem('blockly-projects', JSON.stringify(sampleProjects));
    }
  }
}
