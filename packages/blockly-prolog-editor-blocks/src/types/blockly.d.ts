/**
 * Blockly Type Declarations
 * Minimal declarations to satisfy TypeScript compiler
 */

declare module 'blockly' {
    export interface BlockDefinition {
        type: string;
        message0: string;
        args0?: any[];
        message1?: string;
        args1?: any[];
        output?: string | string[] | null;
        previousStatement?: string | string[] | null;
        nextStatement?: string | string[] | null;
        colour?: number | string;
        tooltip?: string;
        helpUrl?: string;
        mutator?: string;
        extensions?: string[];
        inputsInline?: boolean;
    }

    export const Blocks: { [key: string]: any };
    export function defineBlocksWithJsonArray(blocks: BlockDefinition[]): void;
    
    export class Block {
        getFieldValue(name: string): any;
        getField(name: string): any;
        jsonInit(json: BlockDefinition): void;
        type: string;
    }
}

declare module 'blockly/javascript' {
    export const javascriptGenerator: {
        forBlock: { [key: string]: (block: any, generator: any) => string | [string, number] };
        valueToCode(block: any, name: string, order: number): string;
        statementToCode(block: any, name: string): string;
        prefixLines(code: string, prefix: string): string;
        INDENT: string;
        ORDER_ATOMIC: number;
        ORDER_NONE: number;
        ORDER_FUNCTION_CALL: number;
        ORDER_MEMBER: number;
    };
    
    export const Order: {
        ATOMIC: number;
        NONE: number;
        FUNCTION_CALL: number;
        MEMBER: number;
        AWAIT: number;
        RELATIONAL: number;
    };
    
    export type OrderType = typeof Order[keyof typeof Order];
}

declare module 'blockly/core/utils/toolbox' {
    export interface ToolboxItemInfo {
        kind: string;
        type?: string;
        name?: string;
        colour?: string;
        contents?: ToolboxItemInfo[];
        custom?: string;
    }
    
    export interface ToolboxDefinition {
        kind: string;
        contents: ToolboxItemInfo[];
    }
}
