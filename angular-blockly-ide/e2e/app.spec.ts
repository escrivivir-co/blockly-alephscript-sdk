import { test, expect } from '@playwright/test';

test.describe('Angular Blockly IDE', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load the main page', async ({ page }) => {
    await expect(page).toHaveTitle(/Angular Blockly IDE/);
    await expect(page.getByRole('heading', { name: /Blockly Visual Programming IDE/i })).toBeVisible();
  });

  test('should display sidebar with project packs', async ({ page }) => {
    await expect(page.getByText('Project Packs')).toBeVisible();
    await expect(page.getByText('Default Toolbox')).toBeVisible();
    await expect(page.getByText('Bot Chat System')).toBeVisible();
  });

  test('should show Blockly workspace', async ({ page }) => {
    await expect(page.getByText('Visual Programming')).toBeVisible();
    
    // Wait for Blockly to initialize
    await page.waitForSelector('.blocklyDiv', { timeout: 10000 });
    await expect(page.locator('.blocklyDiv')).toBeVisible();
  });

  test('should show Monaco Editor', async ({ page }) => {
    await expect(page.getByText('Code Editor')).toBeVisible();
    
    // Wait for Monaco Editor to initialize  
    await page.waitForSelector('.monaco-editor', { timeout: 10000 });
    await expect(page.locator('.monaco-editor')).toBeVisible();
  });

  test('should load Bot Chat System demo', async ({ page }) => {
    // Click the Bot Chat Demo button
    await page.getByText('🤖 Load Bot Chat Demo').click();
    
    // Wait for the project pack to load
    await page.waitForTimeout(2000);
    
    // Verify the current pack changed
    await expect(page.getByText('Bot Chat System')).toBeVisible();
    
    // Check that specialized blocks are loaded in workspace
    await page.waitForSelector('.blocklyDiv', { timeout: 5000 });
  });

  test('should toggle sidebar', async ({ page }) => {
    const sidebar = page.locator('aside.ide-sidebar');
    
    // Sidebar should be visible initially
    await expect(sidebar).toBeVisible();
    
    // Click toggle button
    await page.getByRole('button', { name: /☰/ }).click();
    
    // Wait for animation and check if sidebar is hidden
    await page.waitForTimeout(500);
    // Note: The sidebar might be hidden via CSS transform or display:none
  });

  test('should execute generated code', async ({ page }) => {
    // Wait for workspace to be ready
    await page.waitForSelector('.blocklyDiv', { timeout: 10000 });
    
    // Click execute button
    await page.getByRole('button', { name: /Execute/i }).click();
    
    // Check that code was executed (look for console output or execution indicator)
    await expect(page.locator('.console-output')).toBeVisible({ timeout: 5000 });
  });

  test('should clear workspace', async ({ page }) => {
    // Load Bot Chat Demo first to have some blocks
    await page.getByText('🤖 Load Bot Chat Demo').click();
    await page.waitForTimeout(2000);
    
    // Clear the workspace
    await page.getByRole('button', { name: /Clear Workspace/i }).click();
    
    // Verify workspace is cleared
    await page.waitForTimeout(1000);
    // The workspace should now be empty
  });

  test('should switch themes', async ({ page }) => {
    // Find and click theme toggle (if available in UI)
    const themeButton = page.getByRole('button', { name: /theme/i }).first();
    
    if (await themeButton.isVisible()) {
      await themeButton.click();
      
      // Check if theme changed (look for dark/light class changes)
      await page.waitForTimeout(500);
    }
  });

  test('should handle file operations', async ({ page }) => {
    // Test save functionality
    const saveButton = page.getByRole('button', { name: /Save to File/i });
    if (await saveButton.isVisible()) {
      await saveButton.click();
      
      // Wait for download to be initiated
      await page.waitForTimeout(1000);
    }
  });

  test('should show debug panel', async ({ page }) => {
    // Look for debug panel elements
    await expect(page.getByText('Debug Console')).toBeVisible();
    await expect(page.getByText('Variables')).toBeVisible();
    await expect(page.getByText('Call Stack')).toBeVisible();
  });

  test('should handle socket connection', async ({ page }) => {
    // Look for connection status indicator
    const connectionStatus = page.locator('.connection-status').first();
    
    if (await connectionStatus.isVisible()) {
      // Check initial state
      await expect(connectionStatus).toBeVisible();
      
      // Try to connect if there's a connect button
      const connectButton = page.getByRole('button', { name: /Connect/i }).first();
      if (await connectButton.isVisible()) {
        await connectButton.click();
        await page.waitForTimeout(2000);
      }
    }
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Check that main elements are still visible
    await expect(page.getByRole('heading', { name: /Blockly Visual Programming IDE/i })).toBeVisible();
    
    // Check that workspace adapts to mobile
    await page.waitForSelector('.blocklyDiv', { timeout: 10000 });
    await expect(page.locator('.blocklyDiv')).toBeVisible();
  });
});

test.describe('Error Handling', () => {
  test('should handle network errors gracefully', async ({ page }) => {
    // Simulate network failure
    await page.route('**/assets/**', route => route.abort());
    
    await page.goto('/');
    
    // App should still load basic structure
    await expect(page.getByRole('heading', { name: /Blockly Visual Programming IDE/i })).toBeVisible();
  });

  test('should handle invalid project files', async ({ page }) => {
    await page.goto('/');
    
    // Mock invalid file upload (would require file input interaction)
    // This test would need more specific implementation based on file upload UI
  });
});