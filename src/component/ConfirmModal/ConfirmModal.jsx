import './ConfirmModal.css'

function ConfirmModal({ isOpen, message, onConfirm, onCancel, confirmText = 'Подтвердить', cancelText = 'Отменить' }) {
    if (!isOpen) return null

    return (
        <div className="confirm-modal__overlay" onClick={onCancel}>
            <div className="confirm-modal__content" onClick={(e) => e.stopPropagation()}>
                <div className="confirm-modal__icon">
                    <ion-icon name="warning-outline"></ion-icon>
                </div>
                <h3 className="confirm-modal__title">Подтверждение</h3>
                <p className="confirm-modal__message">{message}</p>
                <div className="confirm-modal__buttons">
                    <button className="confirm-modal__button confirm-modal__button--cancel" onClick={onCancel}>
                        {cancelText}
                    </button>
                    <button className="confirm-modal__button confirm-modal__button--confirm" onClick={onConfirm}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmModal

