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
