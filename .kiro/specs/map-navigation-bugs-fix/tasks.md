# Implementation Plan

- [ ] 1. Write bug condition exploration tests
  - **Property 1: Bug Condition** - Path, Mini-Map, and Promo Display Bugs
  - **CRITICAL**: These tests MUST FAIL on unfixed code - failure confirms the bugs exist
  - **DO NOT attempt to fix the tests or the code when they fail**
  - **NOTE**: These tests encode the expected behavior - they will validate the fixes when they pass after implementation
  - **GOAL**: Surface counterexamples that demonstrate the bugs exist
  - **Scoped PBT Approach**: For deterministic bugs, scope the properties to the concrete failing cases to ensure reproducibility

  - [x] 1.1 Test Bug 1 - Path not drawn on Map Hub canvas
    - Test that when fullVisualPath.length > 1 in Map Hub view, the path is drawn on canvas
    - Setup: Select 3 products, click "Optimize Route"
    - Expected on UNFIXED code: fullVisualPath has data but no blue path line visible on canvas (test FAILS)
    - Verification: Check canvas pixel data or use visual regression testing
    - Document counterexample: "fullVisualPath contains 8 points but canvas shows no blue path"
    - _Requirements: 2.1_

  - [x] 1.2 Test Bug 2 - Mini-map not shown in AR Navigation
    - Test that when in navigation view and isAnimating is true, mini-map element exists and is rendered
    - Setup: Select 2 products, click "Optimize Route", then "Start Navigation"
    - Expected on UNFIXED code: No mini-map element in DOM (test FAILS)
    - Verification: document.getElementById('mini-map-canvas') === null
    - Document counterexample: "In navigation view but mini-map-canvas element does not exist"
    - _Requirements: 2.2_

  - [x] 1.3 Test Bug 3 - Promo modal not shown when reaching zone with promotion
    - Test that when user reaches a zone with promotion, checkForPromos() is called and modal is shown
    - Setup: Select product in "Snacks" zone (has promotion), simulate reaching destination
    - Expected on UNFIXED code: Promo modal remains hidden (test FAILS)
    - Verification: promoModal.classList.contains('hidden') === true after reaching zone
    - Document counterexample: "Reached Snacks zone with promotion but modal not displayed"
    - _Requirements: 2.3_

  - [x] 1.4 Mark exploration tests complete
    - Ensure all 3 bug condition tests are written and run on unfixed code
    - Document all counterexamples found
    - Confirm tests fail as expected (proving bugs exist)

- [ ] 2. Write preservation property tests (BEFORE implementing fix)
  - **Property 2: Preservation** - Non-Buggy Behavior Preservation
  - **IMPORTANT**: Follow observation-first methodology
  - Observe behavior on UNFIXED code for non-buggy inputs
  - Write property-based tests capturing observed behavior patterns from Preservation Requirements
  - Property-based testing generates many test cases for stronger guarantees
  - Run tests on UNFIXED code
  - **EXPECTED OUTCOME**: Tests PASS (this confirms baseline behavior to preserve)

  - [x] 2.1 Test route calculation preservation
    - Observe: sortProductsTSP() calculates route using TSP algorithm on unfixed code
    - Write property-based test: for any set of 1-10 products, route calculation produces same result
    - Test with multiple product combinations
    - Verify test passes on UNFIXED code
    - _Requirements: 3.1_

  - [x] 2.2 Test progress bar update preservation
    - Observe: Progress bar updates correctly when "Got it" is clicked on unfixed code
    - Write property-based test: for any navigation state, progress bar shows correct percentage
    - Test progress updates from 0% to 100% across different product counts
    - Verify test passes on UNFIXED code
    - _Requirements: 3.2_

  - [x] 2.3 Test view switching preservation
    - Observe: View switching works correctly on unfixed code
    - Write property-based test: for any view transition, correct view is displayed
    - Test transitions: selection → hub → navigation → summary
    - Verify test passes on UNFIXED code
    - _Requirements: 3.3, 3.4, 3.7_

  - [x] 2.4 Test animation and button state preservation
    - Observe: Animation and button states work correctly on unfixed code
    - Write property-based test: "Got it" button is disabled during animation, enabled when arrived
    - Test animation behavior with different waypoint configurations
    - Verify test passes on UNFIXED code
    - _Requirements: 3.5_

  - [x] 2.5 Test canvas rendering preservation
    - Observe: Shelves, zones, and user position render correctly on unfixed code
    - Write property-based test: for any map state, shelves and zones are drawn correctly
    - Test rendering in both Map Hub and AR Navigation views
    - Verify test passes on UNFIXED code
    - _Requirements: 3.6_

  - [x] 2.6 Mark preservation tests complete
    - Ensure all preservation tests pass on UNFIXED code
    - Confirm baseline behavior is captured correctly

- [ ] 3. Fix for map navigation bugs

  - [x] 3.1 Implement Bug 1 fix - Draw path on Map Hub canvas
    - Add path drawing logic in drawMap() function
    - Check if fullVisualPath.length > 1
    - Use ctx.strokeStyle = '#3b82f6' (blue color)
    - Use ctx.lineWidth = 3-4 pixels
    - Use ctx.lineCap = 'round' and ctx.lineJoin = 'round' for smooth lines
    - Draw lines connecting all points in fullVisualPath using ctx.moveTo() and ctx.lineTo()
    - Call ctx.stroke() to render the path
    - _Bug_Condition: isBugCondition1(state) where state.currentView == 'hub' AND state.fullVisualPath.length > 1 AND NOT pathIsDrawnOnCanvas(state.canvas)_
    - _Expected_Behavior: Path is drawn on canvas with blue color connecting all points in fullVisualPath_
    - _Preservation: Route calculation, view switching, and other canvas rendering remain unchanged_
    - _Requirements: 2.1, 3.1, 3.6_

  - [x] 3.2 Implement Bug 2 fix - Add mini-map in AR Navigation
    - Add mini-map HTML element in index.html
    - Create div container "ar-mini-map-container" in #navigation-view
    - Add canvas element "mini-map-canvas" inside container
    - Position at top-right corner (top: 180px, right: 20px)
    - Add CSS styles for mini-map in style.css
    - Style .ar-mini-map-container: position absolute, width 120px, height 120px, border-radius 12px, background rgba(255,255,255,0.95), box-shadow
    - Style #mini-map-canvas: width 100%, height 100%, border-radius 12px
    - Create drawMiniMap() function in main.js
    - Get mini-map canvas context
    - Draw scaled-down version of map (shelves, zones, path, user position)
    - Call drawMiniMap() in gameLoop() when currentView === 'navigation'
    - Initialize mini-map canvas in switchView('navigation')
    - _Bug_Condition: isBugCondition2(state) where state.currentView == 'navigation' AND state.isAnimating == true AND NOT miniMapElementExists() AND NOT miniMapIsRendered()_
    - _Expected_Behavior: Mini-map element exists and displays real-time position and path_
    - _Preservation: Main map rendering, animation, and navigation logic remain unchanged_
    - _Requirements: 2.2, 3.2, 3.5, 3.6_

  - [x] 3.3 Implement Bug 3 fix - Show promo modal when reaching zone
    - Fix checkForPromos() logic to use pickedCount instead of currentTargetIndex
    - Change from selectedProducts[currentTargetIndex - 1] to selectedProducts[pickedCount - 1]
    - Add check that pickedCount > 0 before accessing array
    - Call checkForPromos() in updateUserPosition() when destination is reached
    - Add call after isAnimating = false when currentWaypointIndex >= currentWaypoints.length
    - Ensure checkForPromos() is only called in navigation view
    - Alternative: Call checkForPromos() in handlePickUp() before setupNextSegment()
    - Prevent duplicate calls if using both approaches
    - _Bug_Condition: isBugCondition3(state) where state.currentView == 'navigation' AND userReachedDestination(state) AND promoExistsForZone(state.currentZone) AND NOT promoModalIsShown()_
    - _Expected_Behavior: Promo modal is shown with correct title and description when user reaches zone with promotion_
    - _Preservation: Navigation flow, progress updates, and other modal behaviors remain unchanged_
    - _Requirements: 2.3, 3.2, 3.4_

  - [x] 3.4 Verify bug condition exploration tests now pass
    - **Property 1: Expected Behavior** - Path, Mini-Map, and Promo Display Fixed
    - **IMPORTANT**: Re-run the SAME tests from task 1 - do NOT write new tests
    - The tests from task 1 encode the expected behavior
    - When these tests pass, it confirms the expected behavior is satisfied
    - Run all 3 bug condition tests from step 1
    - **EXPECTED OUTCOME**: All tests PASS (confirms bugs are fixed)
    - Test 1.1: Path is now drawn on Map Hub canvas
    - Test 1.2: Mini-map element exists and renders in AR Navigation
    - Test 1.3: Promo modal shows when reaching zone with promotion
    - _Requirements: 2.1, 2.2, 2.3_

  - [x] 3.5 Verify preservation tests still pass
    - **Property 2: Preservation** - Non-Buggy Behavior Unchanged
    - **IMPORTANT**: Re-run the SAME tests from task 2 - do NOT write new tests
    - Run all preservation property tests from step 2
    - **EXPECTED OUTCOME**: All tests PASS (confirms no regressions)
    - Test 2.1: Route calculation still works the same
    - Test 2.2: Progress bar updates still work correctly
    - Test 2.3: View switching still works correctly
    - Test 2.4: Animation and button states still work correctly
    - Test 2.5: Canvas rendering of shelves/zones still works correctly
    - Confirm all tests still pass after fixes (no regressions)
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7_

- [x] 4. Checkpoint - Ensure all tests pass
  - Verify all bug condition tests pass (path drawn, mini-map shown, promo displayed)
  - Verify all preservation tests pass (no regressions in existing functionality)
  - Test complete user flow: selection → hub (see path) → navigation (see mini-map) → reach zone (see promo) → complete shopping → summary
  - Test with different product combinations (1-10 products)
  - Test with zones that have and don't have promotions
  - Ensure visual feedback (path, mini-map) displays correctly throughout flow
  - Ask user if any questions or issues arise
