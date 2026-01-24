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
      },
      // AAIA Autonomous Agents Sample Projects
      {
        id: 'aaia-cognitive-demo',
        name: 'AAIA Cognitive Agent Demo',
        description: 'Demo of autonomous agents running cognitive cycles with FIAs and mundo perception',
        status: 'inactive',
        version: '1.0.0',
        lastModified: new Date(Date.now() - 1800000), // 30 mins ago
        blocks: 15,
        connections: 10,
        workspace: {
          xml: `<xml xmlns="https://developers.google.com/blockly/xml">
            <block type="aaia_agent_scenario" x="50" y="30">
              <field name="SCENARIO_NAME">Logic Demo</field>
              <statement name="SETUP">
                <block type="aaia_create_session">
                  <field name="APP_ID">demo-logica</field>
                  <field name="SESSION_NAME">demo_session</field>
                  <next>
                    <block type="aaia_delay">
                      <field name="DURATION">500</field>
                      <next>
                        <block type="aaia_play_all_fias"></block>
                      </next>
                    </block>
                  </next>
                </block>
              </statement>
              <statement name="RUN">
                <block type="aaia_cognitive_cycle">
                  <field name="ITERATIONS">5</field>
                  <field name="DELAY">200</field>
                  <statement name="PER_CYCLE">
                    <block type="aaia_query_mundo">
                      <next>
                        <block type="aaia_log_agent_state">
                          <field name="LEVEL">info</field>
                        </block>
                      </next>
                    </block>
                  </statement>
                </block>
              </statement>
              <statement name="TEARDOWN">
                <block type="aaia_stop_all_fias">
                  <next>
                    <block type="aaia_destroy_session"></block>
                  </next>
                </block>
              </statement>
            </block>
            <block type="aaia_on_fia_step" x="500" y="30">
              <statement name="HANDLER">
                <block type="aaia_log_agent_state">
                  <field name="LEVEL">debug</field>
                </block>
              </statement>
            </block>
            <block type="aaia_on_mundo_state" x="500" y="150">
              <statement name="HANDLER">
                <block type="aaia_event_data"></block>
              </statement>
            </block>
          </xml>`,
          javascript: `// AAIA Scenario: Logic Demo
async function runScenario_Logic_Demo() {
  console.log('Starting scenario: Logic Demo');

  // Setup
  const session = await aaiaClient.createSession('demo-logica', 'demo_session');
  await new Promise(r => setTimeout(r, 500));
  const fias = await aaiaClient.listFias(session.sessionId);
  for (const fia of fias) {
    await aaiaClient.setFiaState(session.sessionId, fia.index, 'PLAY');
  }

  // Run
  try {
    // Run cognitive cycles
    for (let __cycle = 0; __cycle < 5; __cycle++) {
      const __fias = await aaiaClient.listFias(session.sessionId);
      for (let __i = 0; __i < __fias.length; __i++) {
        await aaiaClient.stepFia(session.sessionId, __i);
      }
      const mundo = await aaiaClient.queryMundo(session.sessionId);
      console.log('Mundo state:', mundo);
      console.log('Cycle', __cycle + 1, 'completed');
      await new Promise(r => setTimeout(r, 200));
    }
  } finally {
    // Teardown
    const fias = await aaiaClient.listFias(session.sessionId);
    for (const fia of fias) {
      await aaiaClient.setFiaState(session.sessionId, fia.index, 'STOP');
    }
    await aaiaClient.destroySession(session.sessionId);
  }
}
await runScenario_Logic_Demo();

// Event handler: On FIA Step
aaiaClient.onFiaStep((event) => {
  console.log('[DEBUG] FIA step:', event);
});

// Event handler: On Mundo State
aaiaClient.onMundoState((event) => {
  console.log('Mundo state changed:', event);
});`
        }
      },
      {
        id: 'aaia-parallel-agents',
        name: 'AAIA Parallel Agents',
        description: 'Run multiple autonomous agents in parallel with synchronization',
        status: 'inactive',
        version: '1.0.0',
        lastModified: new Date(Date.now() - 3600000), // 1 hour ago
        blocks: 12,
        connections: 8,
        workspace: {
          xml: `<xml xmlns="https://developers.google.com/blockly/xml">
            <block type="aaia_agent_scenario" x="50" y="30">
              <field name="SCENARIO_NAME">Parallel Agents</field>
              <statement name="SETUP">
                <block type="aaia_create_session">
                  <field name="APP_ID">demo-sbr</field>
                  <field name="SESSION_NAME">parallel_session</field>
                </block>
              </statement>
              <statement name="RUN">
                <block type="aaia_parallel_agents">
                  <field name="WAIT_MODE">all</field>
                  <statement name="AGENTS">
                    <block type="aaia_cognitive_cycle">
                      <field name="ITERATIONS">3</field>
                      <field name="DELAY">100</field>
                    </block>
                  </statement>
                </block>
              </statement>
              <statement name="TEARDOWN">
                <block type="aaia_destroy_session"></block>
              </statement>
            </block>
          </xml>`,
          javascript: `// AAIA Scenario: Parallel Agents
async function runScenario_Parallel_Agents() {
  console.log('Starting scenario: Parallel Agents');

  // Setup
  const session = await aaiaClient.createSession('demo-sbr', 'parallel_session');

  // Run
  try {
    // Run agents in parallel
    await Promise.all([
      (async () => {
        for (let __cycle = 0; __cycle < 3; __cycle++) {
          const __fias = await aaiaClient.listFias(session.sessionId);
          for (let __i = 0; __i < __fias.length; __i++) {
            await aaiaClient.stepFia(session.sessionId, __i);
          }
          await new Promise(r => setTimeout(r, 100));
        }
      })()
    ]);
  } finally {
    // Teardown
    await aaiaClient.destroySession(session.sessionId);
  }
}
await runScenario_Parallel_Agents();`
        }
      },
      // Prolog Logic Reasoning Sample Projects
      {
        id: 'prolog-character-brain-demo',
        name: 'Prolog Character Brain Demo',
        description: 'Demo of character reasoning using Prolog brain files with decision logic',
        status: 'inactive',
        version: '1.0.0',
        lastModified: new Date(Date.now() - 900000), // 15 mins ago
        blocks: 8,
        connections: 5,
        workspace: {
          xml: `<xml xmlns="https://developers.google.com/blockly/xml">
            <block type="prolog_create_session_simple" x="50" y="30">
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">character-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_consult_brain" x="50" y="120">
              <value name="CHARACTER">
                <shadow type="text">
                  <field name="TEXT">lucas</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">character-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_decidir_accion" x="50" y="210">
              <value name="CHARACTER">
                <shadow type="text">
                  <field name="TEXT">lucas</field>
                </shadow>
              </value>
              <value name="CONTEXT">
                <shadow type="text">
                  <field name="TEXT">user_asks_for_help</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">character-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_query" x="400" y="30">
              <value name="QUERY">
                <shadow type="text">
                  <field name="TEXT">personaje(lucas, Rol, Traits)</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">character-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_query_all" x="400" y="120">
              <value name="QUERY">
                <shadow type="text">
                  <field name="TEXT">trait(lucas, X)</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">character-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_assert_fact" x="400" y="210">
              <value name="FACT">
                <shadow type="text">
                  <field name="TEXT">mood(lucas, curious)</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">character-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_destroy_session" x="50" y="320">
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">character-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_list_sessions" x="400" y="320"></block>
          </xml>`,
          javascript: `// Prolog Character Brain Demo
// Demonstrates character reasoning using Prolog logic

async function runPrologCharacterDemo() {
  console.log('🧠 Starting Prolog Character Brain Demo');

  // Create session
  const sessionId = 'character-session';
  await prologMCP.createSession(sessionId);
  console.log('✅ Session created:', sessionId);

  try {
    // Load character brain
    await prologMCP.consultBrain(sessionId, 'lucas');
    console.log('✅ Lucas brain loaded');

    // Character makes a decision based on context
    const decision = await prologMCP.decidirAccion(sessionId, 'lucas', 'user_asks_for_help');
    console.log('🎭 Lucas decision:', decision);

    // Query character traits
    const result = await prologMCP.query(sessionId, 'personaje(lucas, Rol, Traits)');
    console.log('📋 Character info:', result);

    // Find all traits
    const traits = await prologMCP.queryAll(sessionId, 'trait(lucas, X)');
    console.log('🔍 All traits:', traits);

    // Assert new mood
    await prologMCP.assertFact(sessionId, 'mood(lucas, curious)');
    console.log('➕ Asserted: mood(lucas, curious)');

  } finally {
    // Cleanup
    await prologMCP.destroySession(sessionId);
    console.log('🗑️ Session destroyed');
  }

  // List remaining sessions
  const sessions = await prologMCP.listSessions();
  console.log('📋 Active sessions:', sessions);
}

await runPrologCharacterDemo();`
        }
      },
      {
        id: 'prolog-iot-sbr-demo',
        name: 'Prolog IoT SBR Reasoning',
        description: 'Situation-Based Reasoning for IoT sensor data with Prolog inference',
        status: 'inactive',
        version: '1.0.0',
        lastModified: new Date(Date.now() - 1200000), // 20 mins ago
        blocks: 8,
        connections: 4,
        workspace: {
          xml: `<xml xmlns="https://developers.google.com/blockly/xml">
            <block type="prolog_create_session_simple" x="50" y="30">
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">iot-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_load_knowledge_base" x="50" y="120">
              <field name="SOURCE">file</field>
              <value name="PATH">
                <shadow type="text">
                  <field name="TEXT">iot-rules.pl</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">iot-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_telemetry_to_facts" x="50" y="220">
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">iot-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_sbr_reasoning" x="50" y="310">
              <field name="SENSOR">temperature</field>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">iot-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_query_with_limit" x="400" y="30">
              <value name="QUERY">
                <shadow type="text">
                  <field name="TEXT">recommendation(Action, Priority)</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">iot-session</field>
                </shadow>
              </value>
              <field name="LIMIT">5</field>
            </block>
            <block type="prolog_get_telemetry_status" x="400" y="130"></block>
            <block type="prolog_telemetry_check_prompt" x="400" y="200">
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">iot-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_sensor_type_dropdown" x="400" y="290">
              <field name="SENSOR">humidity</field>
            </block>
          </xml>`,
          javascript: `// Prolog IoT SBR (Situation-Based Reasoning) Demo
// Demonstrates intelligent sensor data processing with Prolog inference

async function runPrologIoTDemo() {
  console.log('📡 Starting Prolog IoT SBR Demo');

  const sessionId = 'iot-session';
  await prologMCP.createSession(sessionId);
  console.log('✅ Session created:', sessionId);

  try {
    // Load IoT rules knowledge base
    await prologMCP.loadKnowledgeBase(sessionId, 'file', 'iot-rules.pl');
    console.log('✅ IoT rules loaded');

    // Convert telemetry data to Prolog facts
    await prologMCP.telemetryToFacts(sessionId);
    console.log('📊 Telemetry converted to facts');

    // Run SBR reasoning for temperature sensor
    const tempReasoning = await prologMCP.sbrReasoning(sessionId, 'temperature');
    console.log('🌡️ Temperature SBR result:', tempReasoning);

    // Query recommendations with limit
    const recommendations = await prologMCP.queryWithLimit(
      sessionId,
      'recommendation(Action, Priority)',
      5
    );
    console.log('💡 Recommendations:', recommendations);

    // Get telemetry status
    const status = await prologMCP.getTelemetryStatus();
    console.log('📡 Telemetry status:', status);

  } finally {
    await prologMCP.destroySession(sessionId);
    console.log('🗑️ Session destroyed');
  }
}

await runPrologIoTDemo();`
        }
      },
      {
        id: 'prolog-knowledge-management',
        name: 'Prolog Knowledge Base Manager',
        description: 'Manage Prolog rules with templates, consult files, and export capabilities',
        status: 'inactive',
        version: '1.0.0',
        lastModified: new Date(Date.now() - 1500000), // 25 mins ago
        blocks: 10,
        connections: 6,
        workspace: {
          xml: `<xml xmlns="https://developers.google.com/blockly/xml">
            <block type="prolog_create_session_simple" x="50" y="30">
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">kb-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_use_template" x="50" y="120">
              <field name="SOURCE">local</field>
              <value name="TEMPLATE_NAME">
                <shadow type="text">
                  <field name="TEXT">teatro-rules</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">kb-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_consult_file" x="50" y="220">
              <value name="FILENAME">
                <shadow type="text">
                  <field name="TEXT">custom-rules.pl</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">kb-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_assert_fact" x="50" y="310">
              <value name="FACT">
                <shadow type="text">
                  <field name="TEXT">scene(act1, intro)</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">kb-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_export_rules" x="50" y="400">
              <value name="FILENAME">
                <shadow type="text">
                  <field name="TEXT">exported-rules.pl</field>
                </shadow>
              </value>
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">kb-session</field>
                </shadow>
              </value>
            </block>
            <block type="prolog_list_sessions" x="400" y="30"></block>
            <block type="prolog_get_templates" x="400" y="100"></block>
            <block type="prolog_list_sdk_templates" x="400" y="170"></block>
            <block type="prolog_get_rules_resource" x="400" y="240"></block>
            <block type="prolog_clear_knowledge_base" x="400" y="310">
              <value name="SESSION_ID">
                <shadow type="text">
                  <field name="TEXT">kb-session</field>
                </shadow>
              </value>
            </block>
          </xml>`,
          javascript: `// Prolog Knowledge Base Manager Demo
// Demonstrates template usage, file consulting, and rule management

async function runPrologKBManagerDemo() {
  console.log('📚 Starting Prolog Knowledge Base Manager Demo');

  const sessionId = 'kb-session';
  await prologMCP.createSession(sessionId);
  console.log('✅ Session created:', sessionId);

  try {
    // Load template
    await prologMCP.useTemplate(sessionId, 'local', 'teatro-rules');
    console.log('📋 Template loaded: teatro-rules');

    // Consult additional rules file
    await prologMCP.consultFile(sessionId, 'custom-rules.pl');
    console.log('📂 Consulted: custom-rules.pl');

    // Assert a new fact
    await prologMCP.assertFact(sessionId, 'scene(act1, intro)');
    console.log('➕ Asserted: scene(act1, intro)');

    // Export all rules
    await prologMCP.exportRules(sessionId, 'exported-rules.pl');
    console.log('📤 Rules exported to: exported-rules.pl');

  } finally {
    // Clear and destroy
    await prologMCP.clearKnowledgeBase(sessionId);
    await prologMCP.destroySession(sessionId);
    console.log('🗑️ Session destroyed');
  }

  // List available resources
  const sessions = await prologMCP.listSessions();
  console.log('📋 Active sessions:', sessions);

  const templates = await prologMCP.getTemplates();
  console.log('📋 Local templates:', templates);

  const sdkTemplates = await prologMCP.listSdkTemplates();
  console.log('📋 SDK templates:', sdkTemplates);

  const rulesCatalog = await prologMCP.getRulesResource();
  console.log('📖 Rules catalog:', rulesCatalog);
}

await runPrologKBManagerDemo();`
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
