// style.js
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#f1f5f9',
  },
  input: {
    width: '80%',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 15,
    color: '#e2e8f0',
    textAlign: 'center',
  },
  item: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 10,
    marginVertical: 8,
    width: '100%', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
    alignSelf: 'flex-start', 
  },
  itemTexto: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  itemSubtexto: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    width: '100%', 
    gap: 10,        
  },
  vazio: {
    textAlign: 'center',
    marginTop: 20,
    color: '#94a3b8',
    fontStyle: 'italic',
    fontSize: 15,
  },
});

export default styles;