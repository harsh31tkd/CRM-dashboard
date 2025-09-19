let customers = JSON.parse(localStorage.getItem("customers") || "[]");

// Show Welcome Page
function showWelcome() {
document.getElementById('container').innerHTML = `
<h1>Welcome to the CRM Dashboard</h1>
<p style="text-align:center; margin-top:20px;">
  Use the sidebar to enter leads or view customer management.
</p>
`;
}

// Load default welcome page on initial load
window.onload = function(){
showWelcome();
}
// Show Enter Lead Form
    function showForm() {
      document.getElementById('container').innerHTML = `
        <h2>Enter Lead</h2>
        <form onsubmit="saveLead(event)">
          <label>Name:</label>
          <input type="text" id="name" required>
          <label>City:</label>
          <input type="text" id="city" required>
          <label>Phone:</label>
          <input type="number" id="phone" required>
          <label>Requirement:</label>
          <input type="text" id="requirement" required>
          <label>Address:</label>
          <textarea id="address" required></textarea>
          <button type="submit">Submit</button>
        </form>
      `;
    }

function saveLead(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const city = document.getElementById('city').value;
  const countryCode = document.getElementById('countryCode').value;
  const phone = document.getElementById('phone').value;
  const requirement = document.getElementById('requirement').value;
  const address = document.getElementById('address').value;
  const dateTime = new Date().toLocaleString();

  customers.push({
    name,
    city,
    phone: countryCode + " " + phone,
    requirement,
    address,
    status: "New",
    dateTime
  });

  localStorage.setItem("customers", JSON.stringify(customers));

  // auto-download updated Excel after adding lead
  downloadExcel();

  alert("Lead saved!");
  showCustomers();
}


    // Show Customers Table
    function showCustomers() {
  let html = `<h2>Customer Management</h2>
    <div style="margin:15px 0; text-align:right;">
      <button class="dobtn" onclick="downloadExcel()">Download Excel</button>
      <input type="file"  id="uploadExcel" accept=".xlsx" style="display:none" onchange="uploadExcel(event)">
      <button class="dobtn" onclick="document.getElementById('uploadExcel').click()">Upload Excel</button>
    </div>
    <table>
      <tr>
        <th>S.No</th>
        <th>Name</th>
        <th>City</th>
        <th>phone</th>
        <th>Requirement</th>
        <th>Address</th>
        <th>Status</th>
        <th>Action</th>
      </tr>`;
  customers.forEach((c,i)=>{
    html += `<tr>
      <td>${i+1}</td>
      <td>${c.name}</td>
      <td>${c.city}</td>
      <td>${c.phone}</td>
      <td>${c.requirement}</td>
      <td>${c.address}</td>
      <td>${c.status}</td>
      <td><button class="dobtn" onclick="editLead(${i})">Follow Up</button></td>
    </tr>`;
  });
  html += "</table>";
  document.getElementById('container').innerHTML = html;
}

function showsno() {
  customers.forEach((c, i) => {
    c.sno = i + 1;
  });
  localStorage.setItem("customers", JSON.stringify(customers));
}




    function showForm() {
  document.getElementById('container').innerHTML = `
    <h2>Enter Lead</h2>
    <form onsubmit="saveLead(event)">
      <label>Name:</label>
      <input type="text" id="name" required>

      <label>City:</label>
      <input type="text" id="city" required>

      <label>Phone:</label>
      <div style="display:flex; gap:5px;">
        <select id="countryCode" required>
          <option value="+91">🇮🇳 India (+91)</option>
          <option value="+1">🇺🇸 USA (+1)</option>
          <option value="+44">🇬🇧 UK (+44)</option>
          <option value="+61">🇦🇺 Australia (+61)</option>
          <option value="+81">🇯🇵 Japan (+81)</option>
        </select>
        <input type="number" id="phone" required placeholder="Phone number">
      </div>

      <label>Requirement:</label>
      <input type="text" id="requirement" required>

      <label>Address:</label>
      <textarea id="address" required></textarea>

      <button type="submit">Submit</button>
    </form>
  `;
}


    // Open Modal to Edit Lead
    function editLead(index) {
  const c = customers[index];

  document.getElementById('editIndex').value = index;
  document.getElementById('editSerial').value = c.serialNo || index+1;
  document.getElementById('editName').value = c.name;
  document.getElementById('editCity').value = c.city;

  // Split phone into country code + number
  let [countryCode, ...rest] = c.phone.split(" ");
  document.getElementById('editCountryCode').value = countryCode;
  document.getElementById('editPhone').value = rest.join(" ");

  document.getElementById('editRequirement').value = c.requirement;
  document.getElementById('editAddress').value = c.address;
  document.getElementById('editStatus').value = c.status;
  document.getElementById('modal').style.display = "flex";
}


document.getElementById('modalForm').onsubmit = function(e){
  e.preventDefault();

  const index = document.getElementById('editIndex').value;
  const countryCode = document.getElementById('editCountryCode').value;
  const phone = document.getElementById('editPhone').value;

  customers[index] = {
    
    name: document.getElementById('editName').value,
    city: document.getElementById('editCity').value,
    phone: countryCode + " " + phone,
    requirement: document.getElementById('editRequirement').value,
    address: document.getElementById('editAddress').value,
    status: document.getElementById('editStatus').value,
    dateTime: customers[index].dateTime
  };

  // sync to localStorage
  localStorage.setItem("customers", JSON.stringify(customers));

  // OPTIONAL: auto-download updated Excel after edit
  // comment this line if you don’t want auto-download
  downloadExcel();

  closeModal();
  showCustomers();
}



    // Delete Lead
    function deleteLead(){
      const index = document.getElementById('editIndex').value;
      if(confirm("Are you sure you want to delete this lead?")){
        customers.splice(index,1);
        localStorage.setItem("customers", JSON.stringify(customers));
        closeModal();
        showCustomers();
      }
    }

    function closeModal(){
      document.getElementById('modal').style.display = "none";
    }

    // Load default
    window.onload = function(){
      showCustomers();
    }

function toggleSidebar() {
  const sidebar = document.querySelector('.left');
  sidebar.classList.toggle('active');
}

// Auto-hide sidebar when clicking an option (mobile)
function handleNavClick(callback) {
  callback();
  const sidebar = document.querySelector('.left');
  if (window.innerWidth <= 768) {
    sidebar.classList.remove('active');
  }
}

// Close sidebar when clicking outside of it
document.addEventListener("click", function (e) {
  const sidebar = document.querySelector(".left");
  const hamburger = document.querySelector(".hamburger");

  if (
    sidebar.classList.contains("active") &&      // sidebar is open
    !sidebar.contains(e.target) &&              // click is NOT inside sidebar
    !hamburger.contains(e.target)               // click is NOT on hamburger
  ) {
    sidebar.classList.remove("active");         // close sidebar
  }
});

function downloadExcel() {
  if (customers.length === 0) {
    alert("No data to export");
    return;
  }
  const ws = XLSX.utils.json_to_sheet(customers);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Customers");
  XLSX.writeFile(wb, "customers.xlsx");
}

function uploadExcel(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const data = new Uint8Array(e.target.result);
    const workbook = XLSX.read(data, { type: 'array' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    customers = XLSX.utils.sheet_to_json(sheet);

    localStorage.setItem("customers", JSON.stringify(customers));
    showCustomers();
  };
  reader.readAsArrayBuffer(file);
}


// Responsive adjustments
window.addEventListener('resize', function() {
  const sidebar = document.querySelector('.left');    
  if (window.innerWidth > 768) {
    sidebar.classList.remove('active'); // Ensure sidebar is visible on larger screens
  } 
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeModal();
  }
});

// Close modal if user clicks outside content
window.onclick = function(event) {
  const modal = document.getElementById("modal");
  if (event.target === modal) {
    closeModal();
  }
}