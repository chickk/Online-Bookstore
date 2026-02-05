package api;

public class ApiException extends RuntimeException {

    // 建構函式，處理一般異常
    public ApiException(String message) {
        super(message);
    }

    public ApiException(String message, Throwable cause) {
        super(message, cause);
    }

    // 靜態內部類，用來處理驗證失敗異常
    public static class ValidationFailure extends ApiException {

        // 儲存欄位名稱的變數，當驗證失敗與特定欄位相關時使用
        private String fieldName = null;

        // 單純的驗證失敗訊息
        public ValidationFailure(String message) {
            super(message);
        }

        // 包含原因的驗證失敗
        public ValidationFailure(String message, Throwable cause) {
            super(message, cause);
        }

        // 與特定欄位相關的驗證失敗
        public ValidationFailure(String fieldName, String message) {
            super(message);
            this.fieldName = fieldName;
        }

        // 與特定欄位相關且包含原因的驗證失敗
        public ValidationFailure(String fieldName, String message, Throwable cause) {
            super(message, cause);
            this.fieldName = fieldName;
        }

        // 獲取欄位名稱
        public String getFieldName() {
            return fieldName;
        }

        // 判斷是否為欄位錯誤
        public boolean isFieldError() {
            return fieldName != null && fieldName.length() > 0;
        }
    }
}

