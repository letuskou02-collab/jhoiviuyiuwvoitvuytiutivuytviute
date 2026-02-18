const cameraService = {
    async takePhoto() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            const video = document.createElement('video');
            video.srcObject = stream;
            video.play();

            return new Promise((resolve) => {
                const canvas = document.createElement('canvas');
                const context = canvas.getContext('2d');

                video.addEventListener('loadedmetadata', () => {
                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;
                    context.drawImage(video, 0, 0);
                    stream.getTracks().forEach(track => track.stop());
                    resolve(canvas.toDataURL('image/png'));
                });
            });
        } catch (error) {
            console.error('Error accessing the camera: ', error);
            throw error;
        }
    }
};

export default cameraService;