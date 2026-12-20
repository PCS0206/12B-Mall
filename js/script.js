const adminPassword = "060206";
const loginBtn = document.getElementById('login-btn');
const adminPasswordInput = document.getElementById('admin-password');
const adminPanel = document.getElementById('admin-panel');
const addProductBtn = document.getElementById('add-product-btn');
const productNameInput = document.getElementById('product-name');
const productList = document.getElementById('product-list');
const goToAdminBtn = document.getElementById('go-to-admin');

// Home Page Logic
if (goToAdminBtn) {
    goToAdminBtn.addEventListener('click', () => {
        window.location.href = 'admin.html';
    });
}

// Admin Page Logic
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        const enteredPassword = adminPasswordInput.value;
        if (enteredPassword === adminPassword) {
            adminPanel.classList.remove('hidden');
            adminPasswordInput.disabled = true;
            loginBtn.innerText = "로그인 완료";
            loginBtn.style.backgroundColor = "#28a745";
        } else {
            alert("비밀번호가 틀렸습니다.");
        }
    });
}

if (addProductBtn) {
    addProductBtn.addEventListener('click', () => {
        const productName = productNameInput.value;
        if (productName.trim() !== "") {
            const li = document.createElement('li');
            li.textContent = productName;
            productList.appendChild(li);
            productNameInput.value = ""; // Clear input
        } else {
            alert("상품 이름을 입력해주세요.");
        }
    });
}
