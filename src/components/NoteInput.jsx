import React from 'react';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // [Basic] Title dan Body sebagai controlled input
      title: '',
      body: '',
      // [Advanced] State untuk pesan error
      errorMessage: '',
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const limit = 50;
    const titleValue = event.target.value;

    // [Skilled] Batasi judul maksimal 50 karakter
    if (titleValue.length <= limit) {
      this.setState({
        title: titleValue,
      });
    }
  }

  onBodyChangeEventHandler(event) {
    // [Basic] Update state body agar menjadi controlled component
    this.setState({
      body: event.target.value,
      errorMessage: '', // Reset error saat user mulai mengetik
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();

    // [Advanced] Tolak submit jika body kurang dari 10 karakter
    if (this.state.body.length < 10) {
      this.setState({
        errorMessage: 'Isi catatan minimal harus 10 karakter!',
      });
      return;
    }

    // [Basic] Panggil props.addNote dan reset form
    this.props.addNote({
      title: this.state.title,
      body: this.state.body,
    });

    this.setState({
      title: '',
      body: '',
      errorMessage: '',
    });
  }

  render() {
    // [Skilled] Hitung sisa karakter judul secara dinamis
    const remainingChars = 50 - this.state.title.length;

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {/* [Advanced] Menampilkan pesan error jika ada */}
        {this.state.errorMessage && (
          <p className="note-input__feedback--error" style={{ color: 'red', marginBottom: '1rem' }}>
            {this.state.errorMessage}
          </p>
        )}

        <form
          onSubmit={this.onSubmitEventHandler}
          data-testid="note-input-form"
        >
          {/* [Skilled] Tampilkan sisa karakter dengan peringatan jika < 10 */}
          <p
            className={`note-input__title__char-limit ${remainingChars < 10 ? 'warning' : ''}`}
            data-testid="note-input-title-remaining"
            style={{ color: remainingChars < 10 ? 'red' : 'inherit' }}
          >
            Sisa karakter: {remainingChars}
          </p>

          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={this.state.title}
            onChange={this.onTitleChangeEventHandler}
            required
            data-testid="note-input-title-field"
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini (min. 10 karakter)..."
            value={this.state.body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;