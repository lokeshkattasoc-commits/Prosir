// Global variables
let currentStep = 1;
let selectedBody = '';
let selectedExam = '';
let selectedType = '';
let uploadedFile = null;
let processedImageData = null;

// Exam data with requirements
const examData = {
    ssc: {
        name: 'Staff Selection Commission',
        exams: {
            'ssc-cgl': {
                name: 'SSC CGL (Combined Graduate Level)',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible'
                    ]
                }
            },
            'ssc-chsl': {
                name: 'SSC CHSL (Combined Higher Secondary Level)',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible'
                    ]
                }
            },
            'ssc-mts': {
                name: 'SSC MTS (Multi Tasking Staff)',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible'
                    ]
                }
            }
        }
    },
    upsc: {
        name: 'Union Public Service Commission',
        exams: {
            'upsc-cse': {
                name: 'UPSC Civil Services Examination',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses',
                        'Professional appearance required'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible',
                        'Use same signature as in documents'
                    ]
                }
            },
            'upsc-cds': {
                name: 'UPSC Combined Defence Services',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible'
                    ]
                }
            }
        }
    },
    ibps: {
        name: 'Institute of Banking Personnel Selection',
        exams: {
            'ibps-po': {
                name: 'IBPS Probationary Officer',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses',
                        'Professional banking attire preferred'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible'
                    ]
                }
            },
            'ibps-clerk': {
                name: 'IBPS Clerk',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible'
                    ]
                }
            }
        }
    },
    railways: {
        name: 'Railway Recruitment Board',
        exams: {
            'rrb-ntpc': {
                name: 'RRB NTPC (Non-Technical Popular Categories)',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible'
                    ]
                }
            },
            'rrb-group-d': {
                name: 'RRB Group D',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible'
                    ]
                }
            }
        }
    },
    psc: {
        name: 'State Public Service Commission',
        exams: {
            'state-pcs': {
                name: 'State PCS (Provincial Civil Services)',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible'
                    ]
                }
            }
        }
    },
    other: {
        name: 'Other Government Bodies',
        exams: {
            'general': {
                name: 'General Government Exam',
                photo: {
                    dimensions: '200x250 pixels',
                    format: 'JPG/JPEG',
                    size: '20KB - 50KB',
                    background: 'White',
                    requirements: [
                        'Recent passport size photograph',
                        'Full face, front view with neutral expression',
                        'Eyes open and clearly visible',
                        'No red-eye effect',
                        'No shadows on face or background',
                        'No head covering (except for religious purposes)',
                        'No dark or tinted glasses'
                    ]
                },
                signature: {
                    dimensions: '140x60 pixels',
                    format: 'JPG/JPEG',
                    size: '10KB - 20KB',
                    background: 'White',
                    requirements: [
                        'Clear signature in black ink',
                        'Signature should be on white paper',
                        'No smudges or blots',
                        'Signature should be clearly visible'
                    ]
                }
            }
        }
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Add event listeners for exam body selection
    const examBodyCards = document.querySelectorAll('.exam-body-card');
    examBodyCards.forEach(card => {
        card.addEventListener('click', function() {
            selectExamBody(this.dataset.body);
        });
    });

    // Add event listeners for type selection
    const typeCards = document.querySelectorAll('.type-card');
    typeCards.forEach(card => {
        card.addEventListener('click', function() {
            selectType(this.dataset.type);
        });
    });

    // Add event listeners for file upload
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');

    uploadZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileSelect);

    // Drag and drop functionality
    uploadZone.addEventListener('dragover', handleDragOver);
    uploadZone.addEventListener('dragleave', handleDragLeave);
    uploadZone.addEventListener('drop', handleDrop);

    // Process button
    document.getElementById('processBtn').addEventListener('click', processImage);
    document.getElementById('downloadBtn').addEventListener('click', downloadProcessedImage);
}

function selectExamBody(body) {
    selectedBody = body;
    
    // Update UI
    document.querySelectorAll('.exam-body-card').forEach(card => {
        card.classList.remove('selected');
    });
    document.querySelector(`[data-body="${body}"]`).classList.add('selected');

    // Populate exam list
    populateExamList(body);
    
    // Move to next step
    showStep(2);
}

function populateExamList(body) {
    const examList = document.getElementById('examList');
    examList.innerHTML = '';

    const exams = examData[body].exams;
    
    Object.keys(exams).forEach(examKey => {
        const exam = exams[examKey];
        const examItem = document.createElement('div');
        examItem.className = 'exam-item';
        examItem.dataset.exam = examKey;
        
        examItem.innerHTML = `
            <h4>${exam.name}</h4>
            <p>Click to select this exam</p>
        `;
        
        examItem.addEventListener('click', function() {
            selectExam(examKey);
        });
        
        examList.appendChild(examItem);
    });
}

function selectExam(exam) {
    selectedExam = exam;
    
    // Update UI
    document.querySelectorAll('.exam-item').forEach(item => {
        item.classList.remove('selected');
    });
    document.querySelector(`[data-exam="${exam}"]`).classList.add('selected');
    
    // Move to next step
    showStep(3);
}

function selectType(type) {
    selectedType = type;
    
    // Update UI
    document.querySelectorAll('.type-card').forEach(card => {
        card.classList.remove('selected');
    });
    document.querySelector(`[data-type="${type}"]`).classList.add('selected');
    
    // Update requirements display
    updateRequirements();
    
    // Move to next step
    showStep(4);
}

function updateRequirements() {
    const examName = examData[selectedBody].exams[selectedExam].name;
    const requirements = examData[selectedBody].exams[selectedExam][selectedType];
    
    document.getElementById('selectedExamName').textContent = examName;
    
    const requirementsList = document.getElementById('requirementsList');
    requirementsList.innerHTML = `
        <div class="requirement-item">
            <i class="fas fa-ruler"></i>
            <span><strong>Dimensions:</strong> ${requirements.dimensions}</span>
        </div>
        <div class="requirement-item">
            <i class="fas fa-file-image"></i>
            <span><strong>Format:</strong> ${requirements.format}</span>
        </div>
        <div class="requirement-item">
            <i class="fas fa-weight-hanging"></i>
            <span><strong>File Size:</strong> ${requirements.size}</span>
        </div>
        <div class="requirement-item">
            <i class="fas fa-palette"></i>
            <span><strong>Background:</strong> ${requirements.background}</span>
        </div>
        <div class="requirement-item">
            <i class="fas fa-list"></i>
            <span><strong>Requirements:</strong></span>
        </div>
    `;
    
    requirements.requirements.forEach(req => {
        const reqItem = document.createElement('div');
        reqItem.className = 'requirement-item';
        reqItem.style.marginLeft = '20px';
        reqItem.innerHTML = `
            <i class="fas fa-check"></i>
            <span>${req}</span>
        `;
        requirementsList.appendChild(reqItem);
    });
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        processFile(file);
    }
}

function handleDragOver(event) {
    event.preventDefault();
    event.currentTarget.classList.add('dragover');
}

function handleDragLeave(event) {
    event.preventDefault();
    event.currentTarget.classList.remove('dragover');
}

function handleDrop(event) {
    event.preventDefault();
    event.currentTarget.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        processFile(files[0]);
    }
}

function processFile(file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        return;
    }

    uploadedFile = file;
    
    // Display file info
    const fileInfo = document.getElementById('fileInfo');
    const uploadZone = document.getElementById('uploadZone');
    const processBtn = document.getElementById('processBtn');
    
    // Show file info
    fileInfo.classList.remove('hidden');
    uploadZone.classList.add('hidden');
    
    // Update file details
    document.getElementById('fileName').textContent = file.name;
    document.getElementById('fileSize').textContent = formatFileSize(file.size);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            document.getElementById('fileDimensions').textContent = `${img.width} x ${img.height} pixels`;
            document.getElementById('previewImage').src = e.target.result;
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
    
    // Enable process button
    processBtn.disabled = false;
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

async function processImage() {
    if (!uploadedFile) return;
    
    // Show loading modal
    document.getElementById('loadingModal').classList.remove('hidden');
    
    try {
        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Process the image according to requirements
        const processedImage = await processImageAccordingToRequirements(uploadedFile);
        
        // Store processed image data
        processedImageData = processedImage;
        
        // Show results
        showStep(5);
        
        // Update result images
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('originalImage').src = e.target.result;
            document.getElementById('processedImage').src = processedImage;
        };
        reader.readAsDataURL(uploadedFile);
        
    } catch (error) {
        alert('Error processing image: ' + error.message);
    } finally {
        // Hide loading modal
        document.getElementById('loadingModal').classList.add('hidden');
    }
}

async function processImageAccordingToRequirements(file) {
    return new Promise((resolve) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        
        img.onload = function() {
            const requirements = examData[selectedBody].exams[selectedExam][selectedType];
            
            // Parse dimensions
            const [width, height] = requirements.dimensions.split('x').map(d => parseInt(d));
            
            // Set canvas size
            canvas.width = width;
            canvas.height = height;
            
            // Fill with white background
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, width, height);
            
            // Calculate scaling to fit image within requirements
            const scale = Math.min(width / img.width, height / img.height);
            const scaledWidth = img.width * scale;
            const scaledHeight = img.height * scale;
            
            // Center the image
            const x = (width - scaledWidth) / 2;
            const y = (height - scaledHeight) / 2;
            
            // Draw the image
            ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
            
            // Convert to blob with quality settings
            canvas.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                resolve(url);
            }, 'image/jpeg', 0.8);
        };
        
        img.src = URL.createObjectURL(file);
    });
}

function downloadProcessedImage() {
    if (!processedImageData) return;
    
    const link = document.createElement('a');
    link.href = processedImageData;
    link.download = `processed_${selectedExam}_${selectedType}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function showStep(step) {
    // Hide all steps
    for (let i = 1; i <= 5; i++) {
        document.getElementById(`step${i}`).classList.add('hidden');
    }
    
    // Show current step
    document.getElementById(`step${step}`).classList.remove('hidden');
    currentStep = step;
}

function goBack(step) {
    showStep(step);
}

function startOver() {
    // Reset all selections
    selectedBody = '';
    selectedExam = '';
    selectedType = '';
    uploadedFile = null;
    processedImageData = null;
    
    // Reset UI
    document.querySelectorAll('.exam-body-card, .type-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    document.getElementById('fileInfo').classList.add('hidden');
    document.getElementById('uploadZone').classList.remove('hidden');
    document.getElementById('processBtn').disabled = true;
    document.getElementById('fileInput').value = '';
    
    // Go back to step 1
    showStep(1);
}
