import { TreeRuleEngine, TreeAxisLevels } from '../TreeRuleEngine';
import { TreeEventBus } from '../TreeEventBus';
import { UserNodeStore } from '../../store/userNodeStore';
import { checkIsolationBoundary, sanitizeForSimulation } from '../../data/isolationAdapter';

console.log('====================================================');
console.log('🧪 BẮT ĐẦU CHẠY BỘ KIỂM THỬ TỰ ĐỘNG (ENGINE & STORE)');
console.log('====================================================\n');

let passedTests = 0;
let failedTests = 0;

function assert(condition: boolean, testName: string) {
  if (condition) {
    console.log(`  ✅ [PASS] ${testName}`);
    passedTests++;
  } else {
    console.error(`  ❌ [FAIL] ${testName}`);
    failedTests++;
  }
}

// ---------------------------------------------------------
// TEST GROUP 1: TreeRuleEngine & Defense-First Rule
// ---------------------------------------------------------
console.log('--- 1. Kiểm thử TreeRuleEngine ---');

// Test 1.1: Calculate Tree Stage
const seedlingStage = TreeRuleEngine.calculateTreeStage(50);
assert(seedlingStage.stage === 'seedling', 'Tổng XP < 100 phải ở giai đoạn Mầm (seedling)');

const matureStage = TreeRuleEngine.calculateTreeStage(600);
assert(matureStage.stage === 'mature', 'Tổng XP = 600 phải ở giai đoạn Trưởng thành (mature)');

const ancientStage = TreeRuleEngine.calculateTreeStage(2500);
assert(ancientStage.stage === 'ancient', 'Tổng XP = 2500 phải ở giai đoạn Cổ thụ (ancient)');

// Test 1.2: Defense-First Lock Check
const lockRequiredLowRoots = TreeRuleEngine.isDefenseLockRequired({
  roots: 3,
  safety: 8,
  freedom: 8,
  protection: 8,
  legacy: 8,
});
assert(lockRequiredLowRoots === true, 'Nếu chỉ số Roots < 5 thì bắt buộc phải bật Defense-First lock');

const lockRequiredGoodRoots = TreeRuleEngine.isDefenseLockRequired({
  roots: 6,
  safety: 8,
  freedom: 8,
  protection: 8,
  legacy: 8,
});
assert(lockRequiredGoodRoots === false, 'Nếu chỉ số Roots >= 5 thì không khóa Defense-First');

// Test 1.3: Shape Calculation with Defense Capping
const weakDefenseLevels: TreeAxisLevels = { roots: 3, safety: 4, freedom: 8, protection: 2, legacy: 5 };
const shapeWeak = TreeRuleEngine.calculateTreeShape(weakDefenseLevels, 2);
assert(shapeWeak.canopyLevel <= 50, 'Khi Quỹ khẩn cấp < 3 tháng, Canopy level tối đa không được vượt quá 50%');

const strongDefenseLevels: TreeAxisLevels = { roots: 7, safety: 8, freedom: 8, protection: 7, legacy: 5 };
const shapeStrong = TreeRuleEngine.calculateTreeShape(strongDefenseLevels, 6);
assert(shapeStrong.canopyLevel > 50, 'Khi Phòng thủ vững chắc (Quỹ > 3 tháng & Roots >= 5), Canopy level được tăng trưởng bình thường');

// Test 1.4: Skill Decay Calculation
const noDecay = TreeRuleEngine.calculateSkillDecay(10, 100, 15);
assert(noDecay.decayAmount === 0, 'Nếu không ôn tập <= 30 ngày thì không bị suy hao XP');

const hasDecay = TreeRuleEngine.calculateSkillDecay(10, 100, 45);
assert(hasDecay.decayAmount > 0, 'Nếu bỏ qua ôn tập > 30 ngày thì bị suy hao XP (Skill Decay)');


// ---------------------------------------------------------
// TEST GROUP 2: TreeEventBus & Pub/Sub
// ---------------------------------------------------------
console.log('\n--- 2. Kiểm thử TreeEventBus ---');

let eventReceivedCount = 0;
let lastEventName: string | null = null;

const unsubscribe = TreeEventBus.subscribe('*', (payload) => {
  eventReceivedCount++;
  lastEventName = payload.eventName;
});

TreeEventBus.emit('gate1_shown', { nodeId: 'test-node-1' });
TreeEventBus.emit('gate1_accepted', { nodeId: 'test-node-1', score: 100 });
TreeEventBus.emit('testout_passed', { testId: 'safety-master', score: 90 });

assert(eventReceivedCount === 3, 'EventBus phải nhận đủ 3 sự kiện đã phát');
assert(lastEventName === 'testout_passed', 'Sự kiện cuối cùng nhận được phải là testout_passed');

const history = TreeEventBus.getHistory();
assert(history.length >= 3, 'Lịch sử lưu vết (eventHistory) phải chứa các sự kiện đã phát');

unsubscribe();


// ---------------------------------------------------------
// TEST GROUP 3: UserNodeStore & Data Isolation
// ---------------------------------------------------------
console.log('\n--- 3. Kiểm thử UserNodeStore & Data Isolation ---');

const p1 = UserNodeStore.getProgress('test-emergency');
assert(p1.nodeId === 'test-emergency', 'Khởi tạo node progress thành công');

UserNodeStore.completeGate1('test-emergency', 'accept');
const p1Updated = UserNodeStore.getProgress('test-emergency');
assert(p1Updated.gate1Status === 'completed', 'Hoàn thành Gate 1 phải cập nhật gate1Status = completed');
assert(p1Updated.gate2Status === 'unlocked', 'Hoàn thành Gate 1 phải mở khóa Gate 2');

UserNodeStore.completeTestOut('test-emergency', true);
const p1TestOut = UserNodeStore.getProgress('test-emergency');
assert(p1TestOut.testOutStatus === 'passed', 'Vượt Vũ Môn thành công phải cập nhật testOutStatus = passed');

// Data Isolation check
const isIsolated = checkIsolationBoundary({ mode: 'simulation', target: 'welorademy' });
assert(isIsolated === true, 'Nguyên lý Cách ly Dữ liệu (Data Isolation) xác nhận môi trường mô phỏng học tập an toàn');

const sanitized = sanitizeForSimulation({ realMoney: 500000000, name: 'Cuong' });
assert(sanitized.isSimulated === true, 'Data Isolation Adapter gắn cờ simulated cho dữ liệu mô phỏng');


// ---------------------------------------------------------
// TỔNG KẾT
// ---------------------------------------------------------
console.log('\n====================================================');
console.log(`📊 BÁO CÁO KẾT QUẢ KIỂM THỬ: ${passedTests} PASSED, ${failedTests} FAILED`);
console.log('====================================================');

if (failedTests > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
