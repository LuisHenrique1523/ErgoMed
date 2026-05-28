import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },

  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 20,
  },

  header: {
    paddingTop: 40,
    paddingBottom: 16,
  },

  logo: {
    color: '#38BDF8',
    fontSize: 38,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  subtitle: {
    color: '#CBD5E1',
    fontSize: 16,
    lineHeight: 24,
  },

  card: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 20,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  cardTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 10,
  },

  durationBadge: {
    backgroundColor: '#38BDF8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },

  durationText: {
    color: '#0F172A',
    fontWeight: 'bold',
    fontSize: 13,
  },

  cardText: {
    color: '#CBD5E1',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 18,
  },

  exerciseButton: {
    backgroundColor: '#38BDF8',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },

  exerciseButtonText: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: 'bold',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContent: {
    width: '85%',
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },

  modalTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },

  modalImage: {
    width: 220,
    height: 220,
    marginVertical: 15,
  },

  modalText: {
    color: '#CBD5E1',
    textAlign: 'center',
    fontSize: 15,
    marginBottom: 15,
  },

  closeButton: {
    backgroundColor: '#38BDF8',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },

  closeButtonText: {
    color: '#0F172A',
    fontWeight: 'bold',
    fontSize: 15,
  },
});